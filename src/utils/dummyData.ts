import { fakerKO as faker } from '@faker-js/faker';

export interface ItemType {
    id: string;
    name: string;
    avatar: string;
    email: string;
    jobTitle: string;
    company: string;
}

export const generateDummyData = (count: number = 1500): ItemType[] => {
    return Array.from({ length: count }).map(() => ({
        id: faker.string.uuid(),
        name: faker.person.fullName(),
        avatar: faker.image.avatar(),
        email: faker.internet.email(),
        jobTitle: faker.person.jobTitle(),
        company: faker.company.name(),
    }));
};

export const INITIAL_DATA = generateDummyData();
