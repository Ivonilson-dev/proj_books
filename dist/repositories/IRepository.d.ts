export interface IRepository<T> {
    findAll(): T[];
    findById(id: number): T | undefined;
    create(entity: T): T;
    update(id: number, entity: Partial<T>): T | undefined;
    delete(id: number): boolean;
}
//# sourceMappingURL=IRepository.d.ts.map