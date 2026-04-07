const express = require('express')
const { graphqlHTTP } = require('express-graphql')
const { buildSchema } = require('graphql')

const schema = buildSchema(`
  type Query {
    gutentag: String
  }
`)

const root = {
  gutentag: () => 'Gutentag, World!',
}

const app = express()
app.use('/graphql', graphqlHTTP({ schema, rootValue: root, graphiql: true }))

app.listen(4000, () => {
  console.log('GraphQL server running at http://localhost:4000/graphql')
})
