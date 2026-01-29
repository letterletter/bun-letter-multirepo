export function demo(str: string) {
  console.log('demo', process.env.Foo)
  return 'demo' + str
}

demo()