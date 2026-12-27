export class EntrySummary {
    id!: number;
    name!: string;
    imageUrl!: string

    constructor(id: number, name: string, url: string) {
        this.id = id;
        this.name = name;
        this.imageUrl = url;
    }
}

export class AnimeSummary extends EntrySummary { 
}

export class StaffSummary extends EntrySummary {
    isVoiceActor!: boolean;

    constructor (id: number, name: string, url: string, isVA: boolean) {
        super(id, name, url);
        this.isVoiceActor = isVA;
    }
}

export class AnimeRoles {
    roles!: Array<string>;
}

export class StaffCredits {
    credits!: Array<string>;
}

export class VACharacters {
    characters!: Array<Character>;
}

class Character {
    name!: string;
    imageUrl!: string;

    constructor(name: string, imageUrl: string){
        this.name = name;
        this.imageUrl = imageUrl;
    }
}

export const placeholderEntry: EntrySummary = {
    name: "Loading...",
    imageUrl: "https://cdn.myanimelist.net/r/42x62/images/questionmark_23.gif",
    id: -1,
}

export class DailyDataSummary {
    name: string = "Loading Game..";
    anime1: AnimeSummary = placeholderEntry;
    anime2: AnimeSummary = placeholderEntry;
    shortestPath: Array<EntrySummary> = [];

    constructor(name: string, anime1: AnimeSummary, anime2: AnimeSummary, shortestPath: Array<EntrySummary>){
        this.name = name;
        this.anime1 = anime1;
        this.anime2 = anime2;
        this.shortestPath = shortestPath;
    }
}