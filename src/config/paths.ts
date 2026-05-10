export const paths = {
  home: { getHref: () => '/' },
  auth: {
    login: { getHref: () => '/auth/login' },
    register: { getHref: () => '/auth/register' },
  },
  app: {
    root: { getHref: () => '/app' },
    tenant: {
      browse: { getHref: () => '/app/tenant/browse' },
      propertyDetail: { getHref: (id: string) => `/app/tenant/browse/${id}` },
      wishlist: { getHref: () => '/app/tenant/wishlist' },
      visits: { getHref: () => '/app/tenant/visits' },
    },
    owner: {
      dashboard: { getHref: () => '/app/owner/dashboard' },
      post: { getHref: () => '/app/owner/post' },
      listings: { getHref: () => '/app/owner/listings' },
    },
    admin: {
      listings: { getHref: () => '/app/admin/listings' },
      users: { getHref: () => '/app/admin/users' },
    },
  },
}
