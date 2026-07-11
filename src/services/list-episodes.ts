import { repositoryPodcast } from "../repositories/podcasts-repository";

export const listEpisodes = async () => { 
    const data = await repositoryPodcast();
    return data;
}