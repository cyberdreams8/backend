require('dotenv').config()
const express = require('express')
const app = express()
// const port = 4000


const githubData = {
  "login": "cyberdreams8",
  "id": 186500474,
  "node_id": "U_kgDOCx3Feg",
  "avatar_url": "https://avatars.githubusercontent.com/u/186500474?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/cyberdreams8",
  "html_url": "https://github.com/cyberdreams8",
  "followers_url": "https://api.github.com/users/cyberdreams8/followers",
  "following_url": "https://api.github.com/users/cyberdreams8/following{/other_user}",
  "gists_url": "https://api.github.com/users/cyberdreams8/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/cyberdreams8/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/cyberdreams8/subscriptions",
  "organizations_url": "https://api.github.com/users/cyberdreams8/orgs",
  "repos_url": "https://api.github.com/users/cyberdreams8/repos",
  "events_url": "https://api.github.com/users/cyberdreams8/events{/privacy}",
  "received_events_url": "https://api.github.com/users/cyberdreams8/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": "nethra",
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 8,
  "public_gists": 0,
  "followers": 0,
  "following": 0,
  "created_at": "2024-10-27T17:26:22Z",
  "updated_at": "2025-08-15T07:46:15Z"
}

app.get('/',(req,res)=>{
    res.send('Hello World Nethra!')
})

app.get('/twitter',(req,res)=>{
    res.send('Hello Twitter!')
})


app.get('/github',(req,res)=>{
    res.json(githubData)
})


app.listen(process.env.PORT,()=>{
    console.log(`app listening on port ${process.env.port}`)
})