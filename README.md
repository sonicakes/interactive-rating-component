# Frontend Mentor - Interactive rating component solution

This is a solution to the [Interactive rating component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/interactive-rating-component-koxpeBUmI). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)


## Overview

### The challenge

Users should be able to:

- View the optimal layout for the app depending on their device's screen size
- See hover states for all interactive elements on the page
- Select and submit a number rating
- See the "Thank you" card state after submitting a rating

### Screenshot

![Initial state](./public/screens/initial.png)
![Active state - rating selected, btn enabled](./public/screens/active.png)
![Thank you screen](./public/screens/ty.png)

## My process

### Built with

- [React](https://reactjs.org/) - JS library

### What I learned

Used this opportunity to build a mini rating app similar to Brad Traversy's rating UI in the 1st section of udemy course: [Modern React From The Beginning](https://www.udemy.com/course/modern-react-from-the-beginning/?couponCode=CP251118G3). Used this to practice the concepts we learned: React Fundamentals - State, hooks, events, props & more. Features-wise, I pretty much stuck to assignment requirements except adding a 'disabled' state for btn when no rating is selected.

```html
<h1>Some HTML code I'm proud of</h1>
```
```css
.proud-of-this-css {
  color: papayawhip;
}
```
```js
const proudOfThisFunc = () => {
  console.log('🎉')
}
```

### Continued development

One necessary feature would be to add a reset/go back btn to go back from TY screen to initial & start again, instead of refreshing the page.
