export class Book {
    constructor(
        public readonly id: number,
        public title: string,
        public author: string,
        public year: number,
        public isAvaliable: boolean = true

    ) {}
}