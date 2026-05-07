

// 1-задание

class Person {
  constructor(name, surname) {
    this.name = name
    this.surname = surname
  }

  print() {
    console.log(`Имя: ${this.name}`)
    console.log(`Фамилия: ${this.surname}`)
  }
}

const person1 = new Person("Нуркыз", "Сайпидинова")
person1.print()


// 2-задание

class User extends Person {
  #password

  constructor(name, surname, password) {
    super(name, surname)
    this.#password = password
  }

  print() {
    const userPassword = prompt("Введите пароль")

    if (userPassword === this.#password) {
      console.log(`Имя: ${this.name}`)
      console.log(`Фамилия: ${this.surname}`)
    } else {
      console.log("Неверный пароль")
    }
  }
}

const user1 = new User("Айпери", "Авазбекова", "81367")
user1.print()