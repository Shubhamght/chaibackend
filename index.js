require('dotenv').config()
const express = require('express')
const app = express()
const port = 3000

const githubData = {
  "login": "shubhamtiwari",
  "id": 11554625,
  "node_id": "MDQ6VXNlcjExNTU0NjI1",
  "avatar_url": "https://avatars.githubusercontent.com/u/11554625?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/shubhamtiwari",
  "html_url": "https://github.com/shubhamtiwari",
  "followers_url": "https://api.github.com/users/shubhamtiwari/followers",
  "following_url": "https://api.github.com/users/shubhamtiwari/following{/other_user}",
  "gists_url": "https://api.github.com/users/shubhamtiwari/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/shubhamtiwari/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/shubhamtiwari/subscriptions",
  "organizations_url": "https://api.github.com/users/shubhamtiwari/orgs",
  "repos_url": "https://api.github.com/users/shubhamtiwari/repos",
  "events_url": "https://api.github.com/users/shubhamtiwari/events{/privacy}",
  "received_events_url": "https://api.github.com/users/shubhamtiwari/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": null,
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 0,
  "public_gists": 0,
  "followers": 0,
  "following": 0,
  "created_at": "2015-03-19T10:49:31Z",
  "updated_at": "2016-02-28T02:40:41Z"
}
app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter', (req, res) => {
  res.send('shubham.com')
})


app.get('/login', (req, res) => {
  res.send('<h1> please login at chaipiyo</h1>')
})

app.get('/youtube', (req, res) => {
  res.send('<h2>Jaldi Chaipiyo</h2>')
})

app.get('/github', (req, res) => {
  res.json(githubData)
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
