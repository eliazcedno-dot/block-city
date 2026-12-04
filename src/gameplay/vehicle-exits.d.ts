export type BuildingBounds = { minX: number; maxX: number; minZ: number; maxZ: number };
export declare function getSafeVehicleExit(position: { x: number; z: number }, heading: number, bounds: readonly BuildingBounds[]): { x: number; z: number } | null;
