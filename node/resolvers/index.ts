import { menuQueries, menuMutations, menuType } from './menu'

export const resolvers = {
  Menu: menuType,
  Mutation: {
    ...menuMutations,
  },
  Query: {
    ...menuQueries,
  },
}
