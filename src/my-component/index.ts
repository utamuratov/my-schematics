import {
  Rule,
  SchematicContext,
  Tree,
  apply,
  url,
  template,
  mergeWith,
  move,
} from "@angular-devkit/schematics";
import { strings } from "@angular-devkit/core";

// Schematic uchun interface
interface MyComponentOptions {
  name: string;
  path?: string;
}

// Asosiy funksiya
export function myComponent(options: MyComponentOptions): Rule {
  return (tree: Tree, context: SchematicContext) => {
    // Template'larni olish
    const sourceTemplates = url("./files");

    // Template'larni qayta ishlash
    const sourceParameterizedTemplates = apply(sourceTemplates, [
      template({
        ...options,
        ...strings, // dasherize, classify va boshqalar
      }),
      move(options.path || ""),
    ]);

    // Fayllarni qo'shish
    return mergeWith(sourceParameterizedTemplates)(tree, context);
  };
}
