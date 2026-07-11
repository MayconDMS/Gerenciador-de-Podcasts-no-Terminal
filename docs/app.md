# Podcast Menager

### Descrição
Um app ao estilo netflix, aonde possa centralizar diferentes podcasts separados por categoria

### Domínio
Podcasts feitos em vídeio

### Features:
- Listas os episódios podcasts em sessões de categorias
    - Saúde, fitness, mentalidade, humor
- Filtrar episódios

### Como vou implemetar:

#### Feature:
Listar os episódios podcasts em sessões de categorias

Vou retonrar em uma api rest (json) o nome podcast, nome do episódio, imagem de cap e link.

``` js
{
    podcastName: "Cleo Abram",
    episodeName: "NVIDIA CEO Jensen Huang's Vision for the Future",
    videoID: "7ARBJQn6QkM"
    cover: "https://i.ytimg.com/vi/7ARBJQn6QkM/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLCZQzVhfYZqhil6OODmQTHkpjehUw/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=7ARBJQn6QkM"
    category: ["technology", "Business"]
}
```
