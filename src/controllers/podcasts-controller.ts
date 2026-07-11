import {IncomingMessage, ServerResponse} from "http";
import {listEpisodes} from "../services/list-episodes";
import {FilterEpisodes} from "../services/filter-episodes";

export const getListEpisodes = async (
    req: IncomingMessage, 
    res: ServerResponse
) => {

    const content = await listEpisodes();

    res.writeHead(200, {"Content-Type": "application/json"});
    res.end(JSON.stringify(content));
}

export const getFilterEpisodes = async (
    req: IncomingMessage, 
    res: ServerResponse
) => {
    const content = await FilterEpisodes(req.url);

    res.writeHead(200, {"Content-Type": "application/json"});
    res.end(JSON.stringify(content));
}

    