<p align="center">
  <img src="https://cdn.jotfor.ms/assets/img/logo2021/jotform-logo-dnd.png" alt="Jotform DND Builder" height="50px" />
</p>
<h1 align="center">Jotform - React Page Builder <small></small></h1>

<div align="center">

**Beautiful** and **accessible** drag and drop page builder with [`React`]


<p align="center">
<img src="https://img.shields.io/npm/v/@jotforminc/dnd-builder" />
    &nbsp;&nbsp;
    <img src='https://img.shields.io/bundlephobia/min/@jotforminc/dnd-builder' />
    &nbsp;&nbsp;
      <a href="https://discord.gg/B3yKEP">
        <img src="https://img.shields.io/discord/689405749981741071?logo=discord"
            alt="chat on Discord"></a>
</p>

![quote application example](/.storybook/assets/readme.gif)


</div>



## Get started ✌️

Install it using one of the following.

```shell
$pnpm add @jotforminc/dnd-builder
```

or

```shell
$npm install @jotforminc/dnd-builder --save
```


## Documentation & API Reference 📖

[Stories & Documentation](https://www.jotform.com/open-source/dnd-builder/)

### Switching reports

Pass a stable `reportID` when reusing a mounted builder for different reports:

```jsx
<Builder {...builderProps} reportID={report.id} pages={report.pages} />
```

Change `reportID` together with the report data. This resets unsaved settings,
selection and cached report callbacks, even when reports reuse the same item IDs.
Keep the ID unchanged while editing the same report. The same prop is supported
by Preview, Presentation and Print.

## Features & Core characteristics

- Ready to use 🎁 💈
- Draggable Elements 🧤
- Extendable items & settings 🛠
- Resizable elements, 📐
- Alignment guides 🪛
- Pagination 📑
- Different view modes  🎉
  - Builder
  - Preview
  - Presentation
  - Print

## License

Code copyright 2021 Jotform. Code released under [the MIT license](https://github.com/jotform/dnd-builder/blob/master/LICENSE.md).
