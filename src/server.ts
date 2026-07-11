import * as http from "http";
import {getFilterEpisodes, getListEpisodes} from "./controllers/podcasts-controller";

const server = http.createServer(
    async (base: http.IncomingMessage, res: http.ServerResponse) => {
        
        const [baseUrl, queryString] = base.url?.split("?") ?? ["", ""];
        
        console.log(baseUrl, queryString);
        
        if(base.method === "GET" && baseUrl === "/api/list") {
            await getListEpisodes(base, res);
        }
        if(base.method === "GET" && baseUrl === "/api/filter") {
            await getFilterEpisodes(base, res);
        }
    }
);

const PORT = process.env.PORT;

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});