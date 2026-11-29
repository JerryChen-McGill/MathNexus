import test from 'node:test';
import assert from 'node:assert/strict';
import { foundationIds, foundationTask } from '../src/data/foundation.ts';
import { curriculumParams } from '../src/data/curriculum.ts';
import { checkGrid, checkHashi, makeGrid, makeHashi, makeJug, makeSort, sortSolved } from '../src/lib/rankedPuzzles.ts';

test('every game has an age-appropriate five-level foundation task with an answer',()=>{
  assert.equal(new Set(foundationIds).size,42);
  for(const id of foundationIds)for(let stage=0;stage<5;stage++){
    const task=foundationTask(id,stage);
    assert.ok(task.prompt&&task.visual&&task.help,`${id} stage ${stage}`);
    assert.ok(task.options.includes(task.correct),`${id} stage ${stage}`);
  }
  assert.equal(foundationTask('math24',0).correct,'3');
});

test('all generated grid puzzles accept their witness solution across every stage',()=>{
  const kinds=['skyscraper','nonogram','killer-sudoku','kakuro','queens','tango','logic-fill'];
  for(const kind of kinds)for(let rank=1;rank<=12;rank++)for(let stage=0;stage<5;stage++){
    const puzzle=makeGrid(kind,rank,stage);
    assert.equal(checkGrid(puzzle,puzzle.solution),true,`${kind} rank ${rank} stage ${stage}`);
    assert.ok(puzzle.givens.some((value,i)=>value!==puzzle.solution[i]),`${kind} rank ${rank} is already solved`);
  }
});

test('sorting and measuring stages start unsolved with attainable targets',()=>{
  for(let rank=1;rank<=12;rank++)for(let stage=0;stage<5;stage++){
    const sort=makeSort(rank,stage);
    assert.equal(sortSolved(sort.tubes,sort.capacity),false);
    assert.equal(sort.tubes.flat().length,sort.colors*sort.capacity);
    const jug=makeJug(rank,stage);
    assert.ok(jug.target>0&&jug.target<jug.caps[0]);
    assert.ok(jug.minMoves>0);
  }
});

test('all bridge puzzles have a connected valid witness and increase in size',()=>{
  let previousSize=0;
  for(let rank=1;rank<=12;rank++)for(let stage=0;stage<5;stage++){
    const puzzle=makeHashi(rank,stage);
    assert.equal(checkHashi(puzzle,puzzle.edges.map(edge=>edge.amount)),true,`rank ${rank} stage ${stage}`);
    assert.equal(checkHashi(puzzle,puzzle.edges.map(()=>0)),false);
    if(stage===0){assert.ok(puzzle.width>=previousSize);previousSize=puzzle.width;}
  }
});

test('chapter parameters change the playable shape of representative games',()=>{
  const ids=['sudoku','magic-square','sliding-puzzle','minesweeper','hanoi','number-pyramid','gomoku','tic-tac-toe','chicken-rabbit','hundred-chicken','sunzi'];
  for(const id of ids){
    const settings=Array.from({length:12},(_,i)=>curriculumParams(id,i+1,{}));
    for(let i=1;i<settings.length;i++){
      const {rank:_a,...previous}=settings[i-1],{rank:_b,...current}=settings[i];
      assert.notDeepEqual(current,previous,`${id} rank ${i+1}`);
    }
  }
});
