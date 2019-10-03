db.auth('root', 'example')

db.createUser({
  user: 'root',
  pwd: 'example',
  roles: [
    {
      role: 'readWrite',
      db: 'pnsdb'
    }
  ]
})
