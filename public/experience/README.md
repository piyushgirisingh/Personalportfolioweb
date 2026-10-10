# Experience photos

Each experience supports one photo. Current files are `xome.jpeg`,
`research.jpeg`, and `irving.jpeg`. Set the matching `photo` field in
`src/data/experiences.ts`:

```ts
photo: {
  src: "/experience/xome.jpeg",
  alt: "A descriptive caption for the actual photo",
  width: 2048,
  height: 1535
}
```

Use the image's actual pixel width and height. The tile reserves its native
aspect ratio and displays the entire photo without stretching or cropping.
Until a photo is provided, or if it fails to load, the tile shows a neutral
placeholder. Photos appear above the text on smaller screens.
