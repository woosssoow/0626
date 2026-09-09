-- Recover data-only Lua tables. Reject all calls, globals, jumps and functions.
local util = require('jit.util')
local vmdef = require('jit.vmdef')
local bit = require('bit')
jit.off()
local allowed = {}
for op in ('TNEW TDUP TSETB TSETS TSETV TSETM KSTR KSHORT KNUM KPRI KNIL MOV RET1 RET0'):gmatch('%S+') do allowed[op] = true end
-- This APK retains table opcodes but renumbers the constant-load opcodes.
local aliases = {MODNV='KSTR', SUBVV='KSHORT', MULVV='KNUM'}
local function clone(t)
  if type(t)~='table' then return t end
  local n={}; for k,v in pairs(t) do n[k]=clone(v) end; return n
end
local function recover(f)
  local regs={}
  for pc=1,util.funcinfo(f).bytecodes-1 do
    local ins=util.funcbc(f,pc)
    local op=vmdef.bcnames:sub(bit.band(ins,255)*6+1,bit.band(ins,255)*6+6):match('%S+')
    op=aliases[op] or op
    local a=bit.band(bit.rshift(ins,8),255)
    local b=bit.rshift(ins,24)
    local c=bit.band(bit.rshift(ins,16),255)
    local d=bit.rshift(ins,16)
    assert(allowed[op], 'non-data opcode '..op..' at '..pc)
    if op=='TDUP' then
      local value=util.funck(f,-d-1); assert(type(value)=='table','TDUP constant'); regs[a]=clone(value)
    elseif op=='TNEW' then regs[a]={}
    elseif op=='TSETB' then regs[b][c]=regs[a]
    elseif op=='TSETS' then regs[b][util.funck(f,-c-1)]=regs[a]
    elseif op=='TSETV' then regs[b][regs[c]]=regs[a]
    elseif op=='KSTR' then regs[a]=util.funck(f,-d-1); assert(type(regs[a])=='string','KSTR constant')
    elseif op=='KSHORT' then regs[a]=d>=32768 and d-65536 or d
    elseif op=='KNUM' then regs[a]=util.funck(f,d); assert(type(regs[a])=='number','KNUM constant')
    elseif op=='KPRI' then if d==0 then regs[a]=nil elseif d==1 then regs[a]=false else regs[a]=true end
    elseif op=='KNIL' then for i=a,d do regs[i]=nil end
    elseif op=='MOV' then regs[a]=regs[d]
    elseif op=='RET1' then return regs[a]
    elseif op=='RET0' then return nil
    else error('unimplemented data opcode '..op) end
  end
  error('no return')
end
local function quote(s)
  return '"' .. s:gsub('[%z\1-\31\\"]', function(c)
    local m = {['"']='\\"', ['\\']='\\\\', ['\n']='\\n', ['\r']='\\r', ['\t']='\\t'}
    return m[c] or string.format('\\u%04x', c:byte())
  end) .. '"'
end
local function json(t)
  if type(t)=='string' then return quote(t) end
  if type(t)=='number' or type(t)=='boolean' then return tostring(t) end
  if type(t)=='nil' then return 'null' end
  assert(type(t)=='table', 'non-data value: '..type(t))
  local keys,out={},{}
  for k in pairs(t) do keys[#keys+1]=k end
  table.sort(keys,function(a,b) return tostring(a)<tostring(b) end)
  for _,k in ipairs(keys) do out[#out+1]=quote(tostring(k))..':'..json(t[k]) end
  return '{'..table.concat(out,',')..'}'
end
local manifest = assert(io.open(arg[1], 'r'))
local out = assert(io.open(arg[2], 'w'))
local failures = assert(io.open(arg[3], 'w'))
local ok_count,fail_count=0,0
for p in manifest:lines() do
  local f,err=loadfile(p)
  if not err then
    local success,value=pcall(recover,f)
    if success and type(value)=='table' then
      out:write(json({source=p:match('(src/.*)%.luac$'),data=value}), '\n')
      ok_count=ok_count+1
    else err=tostring(value) end
  end
  if err then failures:write(p,'\t',err,'\n');fail_count=fail_count+1 end
end
out:close(); failures:close(); manifest:close()
print('Recovered '..ok_count..' tables; rejected '..fail_count..' non-data scripts.')
