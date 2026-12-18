# vantachile portfolio

hey im vantachile and this is the story of how i put my portfolio together

telegram @vantachile

## where it started

i didnt start from an empty folder the original design and development is by evangelos giatsidis and its shared under the mit license so big thanks to him

i took that base and started turning it into my own thing

## what its built with

next js and react for the pages and components

sass modules so every block keeps its own styles and nothing leaks into the rest of the site

gsap with scrolltrigger for everything that moves when you scroll

lenis for that soft smooth scrolling

three js with custom shaders for the background and the fluid effect that follows your pointer

## step one getting it running

first i installed the packages with npm ci and started the local server with npm run dev

then i clicked through every page on desktop and on my phone to understand which component draws what

the pages live in src pages and the shared stuff like the menu footer loader and scrollbar lives in src components

## step two making it mine

i put my name vantachile across the site

contacts live in one file inside src constants so i only have to change them in one place

projects are in their own file there too which means adding new work doesnt require touching the layout

the companies block sits in the clients component

## step three killing the photos

a regular photo felt boring so i replaced it on both the home page and the about page with a real 3d scene made in three js

it lives in one component called gumscene

the gum is a high detail sphere pushed around with sine noise so it looks chewed and it morphs into a flat splat when it hits

a glossy material with clearcoat and a room environment gives it that wet shine

## the envelope

on the home page the gum lands first and a second later the envelope flies in

when you scroll the flap turns over in 3d and the business card slides out while the letters fly together one by one

the card is drawn on a canvas and used as a texture

## the little person

on the about page a bigger piece of gum drops melts into a puddle and a smiling guy grows out of it

his quote shows up under him when he is done

## details i cared about

people who turn on reduced motion in their system see the finished picture right away without the flying around

the animations wait for the loading screen to finish so you actually see them

animations get cleaned up when you leave the page so they dont pile up

i removed the quote from the home page so the animation has room to breathe

## putting it online

the site is hosted on github pages

i push to the main branch then github actions builds the project and publishes it

if something breaks the actions tab shows where

## say hi

if you want a site or just want to talk write me on telegram @vantachile
