import { strict as assert } from 'node:assert'
import { editPixels, resizeCorner, tileRegions } from '../src/lib/crop-selection.ts'
import { fitCrop } from '../src/lib/crop-engine.ts'
const a = {id:1, ...fitCrop(800,600,16/9), ratio:16/9}
assert.deepEqual(a, {id:1,x:0,y:75,width:800,height:450,ratio:16/9})
assert.equal(editPixels(a,'height',180,800,600).width,320)
assert.equal(editPixels(a,'width',400,800,600).height,225)
assert.equal(editPixels({...a,ratio:undefined},'width',2,800,600).width,2)
assert.equal(editPixels(a,'y',9999,800,600).y,150)
for (const corner of ['tl','tr','bl','br']) {
  for (const [dx,dy] of [[5,200],[0,0],[158,19],[410,-33],[-800,-750],[1000,700]]) {
    const b = resizeCorner({...a,ratio:undefined},corner,dx,dy,800,600,true)
    assert.ok(b.x>=0 && b.y>=0 && b.x+b.width<=800 && b.y+b.height<=600)
    assert.ok(b.width>0 && b.height>0 && Math.abs(b.height-b.width*9/16)<1)
    assert.equal(corner.endsWith('l') ? b.x+b.width : b.x,corner.endsWith('l') ? 800:0)
    assert.equal(corner.startsWith('t') ? b.y+b.height : b.y,corner.startsWith('t') ? 525:75)
  }
}
for (const [w,h] of [[3,3],[19,28],[801,601],[4096,1701]]) {
  const grid = tileRegions(w,h,3,3,55)
  assert.equal(grid.reduce((s,v)=>s+v.width*v.height,0),w*h)
  assert.equal(grid[8].id,63)
}
assert.deepEqual(tileRegions(2,2,3,3,1),[])
console.log('Passed ratio, Shift, four-corner bounds, exact pixel edits and lossless grid coverage.')
