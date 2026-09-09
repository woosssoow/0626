-- Read-only bytecode inspection: loads prototypes, never calls game functions.
local util=require('jit.util');local vm=require('jit.vmdef');local bc=require('jit.bc')
vm.bcnames=vm.bcnames:gsub('MODNV ','KSTR  '):gsub('SUBVV ','KSHORT'):gsub('MULVV ','KNUM  ')
local function visit(f,path)
  local inf=util.funcinfo(f);local matches=false;local constants={}
  for i=1,inf.gcconsts do
    local v=util.funck(f,-i)
    if type(v)=='string' then constants[#constants+1]=v;if v:find(arg[2] or '',1,true) then matches=true end
    elseif type(v)=='proto' then visit(v,path..'/'..i) end
  end
  if matches then
    print('PROTO '..path..' STRINGS '..table.concat(constants,' | '))
    for pc=1,inf.bytecodes-1 do
      local ins=util.funcbc(f,pc);local op=vm.bcnames:sub(bit.band(ins,255)*6+1,bit.band(ins,255)*6+6)
      local a=bit.band(bit.rshift(ins,8),255);local b=bit.rshift(ins,24);local c=bit.band(bit.rshift(ins,16),255);local d=bit.rshift(ins,16)
      local k=op:match('KSTR') and util.funck(f,-d-1) or (op:match('TGETS') or op:match('TSETS')) and util.funck(f,-c-1) or op:match('GGET') and util.funck(f,-d-1) or ''
      print(pc,op,a,b,c,d,type(k)=='string' and k or '')
    end
  end
end
visit(assert(loadfile(arg[1])),'root')
