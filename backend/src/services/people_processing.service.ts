import people_data from '../data/people_data.json';

export class PeopleProcessing {
    getById(id: number) {
        return people_data.find((p) => p.id === id);
    }

    getAll(input: string, page: number) {

        const limit =  20;

        const index = (page - 1) * limit;

        const result = people_data.filter((p) => {

            return p.first_name.toLocaleLowerCase().concat(` ${p.last_name.toLocaleLowerCase()}`).includes(input.trim().toLocaleLowerCase());

        }).slice(index, (index) + limit);

        return result;
    }
}
