#Podcast Manager

##Features

- List podcast episodes ordered by categories.
- Filter episodes by podcast name.

Application made using TypeScript and node.js. Using HTTP protocol, returns through an API rest (json) the podcast name, episode name, thumbnail and link.

```js
[
    {
        podcastName: "Distractible",
        episodeName: "Sisyphean (Sis-uh-fee-uhn)",
        videoId: "sezRl-_ty5E",
        thumbnail: "https://i.ytimg.com/vi/sezRl-_ty5E/hqdefault.jpg",
        link: "https://youtu.be/sezRl-_ty5E",
        categories: ["Entertainment", "Comedy"];
    },
    {
        podcastName: "Distractible",
        episodeName: "Gaming News",
        videoId: "vLTAH5yegK4",
        thumbnail: "https://i.ytimg.com/vi/vLTAH5yegK4/hqdefault.jpg",
        link: "https://youtu.be/vLTAH5yegK4",
        categories: ["Entertainment", "Comedy", "Gaming"];
    }
]
```

Port: 8002 <-> Controller (request, response) <-> Server <-> Services (list, filter episodes) <-> Data (repository)