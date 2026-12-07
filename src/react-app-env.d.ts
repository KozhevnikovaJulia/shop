/// <reference types="react-scripts" />

// Добавьте это для поддержки CSS модулей и обычных CSS файлов
declare module "*.css" {
  const content: { [className: string]: string }
  export default content
}

// Для обычных CSS импортов (без модулей)
declare module "*.css" {
  const content: string
  export default content
}
