export type ParkingCar = {
  id: number;
  orientation: 'horizontal' | 'vertical';
  length: 2 | 3;
  position: number;
  target?: boolean;
};

export type ParkingPuzzle = {
  size: number;
  exitRow: number;
  cars: ParkingCar[];
};

const SIZE = 6;

function seedRandom(seed: number): () => number {
  let value = seed >>> 0;
  return () => {
    value += 0x6d2b79f5;
    let next = value;
    next = Math.imul(next ^ (next >>> 15), next | 1);
    next ^= next + Math.imul(next ^ (next >>> 7), next | 61);
    return ((next ^ (next >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffled<T>(items: T[], random: () => number): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function occupied(car: ParkingCar, position = car.position): number[] {
  const row = Math.floor(position / SIZE);
  const col = position % SIZE;
  return Array.from({ length: car.length }, (_, i) =>
    car.orientation === 'horizontal' ? row * SIZE + col + i : (row + i) * SIZE + col,
  );
}

function canPlace(cars: ParkingCar[], candidate: ParkingCar): boolean {
  const cells = occupied(candidate);
  if (cells.some((cell) => cell < 0 || cell >= SIZE * SIZE)) return false;
  const taken = new Set(cars.flatMap((car) => occupied(car)));
  return cells.every((cell) => !taken.has(cell));
}

function slideOptions(cars: ParkingCar[], index: number): number[] {
  const car = cars[index];
  const options: number[] = [];
  const delta = car.orientation === 'horizontal' ? 1 : SIZE;
  for (const direction of [-1, 1]) {
    for (let distance = 1; distance < SIZE; distance++) {
      const position = car.position + direction * distance * delta;
      const row = Math.floor(position / SIZE);
      const col = position % SIZE;
      if (position < 0 || position >= SIZE * SIZE ||
          (car.orientation === 'horizontal' && row !== Math.floor(car.position / SIZE)) ||
          (car.orientation === 'vertical' && col !== car.position % SIZE)) break;
      if (canPlace(cars.filter((_, i) => i !== index), { ...car, position })) options.push(position);
      else break;
    }
  }
  return options;
}

/** Deterministic Rush Hour board with multi-cell cars and a guaranteed exit route. */
export function makeParking(rank: number, stage: number, seedSalt = 0): ParkingPuzzle {
  const random = seedRandom(rank * 431 + stage * 7919 + seedSalt + 17);
  const exitRow = Math.floor(SIZE / 2);
  const cars: ParkingCar[] = [{
    id: 0, orientation: 'horizontal', length: 2, position: exitRow * SIZE, target: true,
  }];
  const blockerColumns = rank >= 8 ? [2, 3, 4, 5] : rank >= 4 ? [2, 3, 4] : [2, 3];
  blockerColumns.forEach((col, index) => cars.push({
    id: cars.length,
    orientation: 'vertical',
    length: 2,
    position: (index % 2 === 0 ? exitRow - 1 : exitRow) * SIZE + col,
  }));
  if (rank >= 8) {
    [SIZE + 1, SIZE + 3, (SIZE - 1) * SIZE + 2, (SIZE - 1) * SIZE + 4].forEach((position) =>
      cars.push({ id: cars.length, orientation: 'horizontal', length: 2, position }));
  }
  const fixedCarCount = cars.length;
  const desiredCars = Math.min(11, Math.max(cars.length, 4 + Math.round(rank * 0.85)));
  const reserved = new Set([
    exitRow * SIZE + 0, exitRow * SIZE + 1, exitRow * SIZE + 4, exitRow * SIZE + 5,
    ...[exitRow - 2, exitRow - 1, exitRow + 1, exitRow + 2]
      .filter((row) => row >= 0 && row < SIZE)
      .flatMap((row) => [2, 3, 4, 5].map((col) => row * SIZE + col)),
    ...blockerColumns.flatMap((col, index) => [
      (index % 2 === 0 ? exitRow - 2 : exitRow + 2) * SIZE + col,
    ]),
  ]);

  // Vertical blockers guarantee the exit is blocked and can slide out of the lane.
  for (let id = cars.length; id < desiredCars; id++) {
    let placed = false;
    for (let attempt = 0; attempt < 220 && !placed; attempt++) {
      const orientation = random() < 0.5 ? 'horizontal' : 'vertical';
      const length: 2 | 3 = rank >= 6 && random() < 0.3 ? 3 : 2;
      const row = Math.floor(random() * (orientation === 'vertical' ? SIZE - length + 1 : SIZE));
      const col = Math.floor(random() * (orientation === 'horizontal' ? SIZE - length + 1 : SIZE));
      const candidate: ParkingCar = { id, orientation, length, position: row * SIZE + col };
      if (occupied(candidate).some((cell) => reserved.has(cell))) continue;
      if (canPlace(cars, candidate)) {
        cars.push(candidate);
        placed = true;
      }
    }
  }

  const shuffleMoves = 18 + rank * 5 + stage * 7;
  let previous = '';
  for (let move = 0; move < shuffleMoves; move++) {
    const choices = shuffled(cars.flatMap((_, index) => index < fixedCarCount ? [] :
      slideOptions(cars, index).map((position) => ({ index, position }))), random);
    const choice = choices.find(({ index, position }) => `${index}:${position}` !== previous);
    if (!choice) break;
    previous = `${choice.index}:${cars[choice.index].position}`;
    cars[choice.index] = { ...cars[choice.index], position: choice.position };
  }

  return { size: SIZE, exitRow, cars };
}

export function canSlideParkingCar(puzzle: ParkingPuzzle, cars: ParkingCar[], index: number, position: number): boolean {
  const car = cars[index];
  if (!car || !occupied(car, position).every((cell) => cell >= 0 && cell < puzzle.size * puzzle.size)) return false;
  const row = Math.floor(position / puzzle.size);
  const col = position % puzzle.size;
  if (car.orientation === 'horizontal' && row !== Math.floor(car.position / puzzle.size)) return false;
  if (car.orientation === 'vertical' && col !== car.position % puzzle.size) return false;
  return canPlace(cars.filter((_, i) => i !== index), { ...car, position });
}

export function parkingExitIsClear(puzzle: ParkingPuzzle, cars: ParkingCar[]): boolean {
  const target = cars.find((car) => car.target);
  if (!target) return false;
  const row = Math.floor(target.position / puzzle.size);
  const col = target.position % puzzle.size;
  if (row !== puzzle.exitRow || col !== puzzle.size - target.length) return false;
  const occupiedCells = new Set(cars.filter((car) => !car.target).flatMap((car) => occupied(car)));
  return Array.from({ length: puzzle.size - col - target.length }, (_, i) => row * puzzle.size + col + target.length + i)
    .every((cell) => !occupiedCells.has(cell));
}
