import { ProductEditorClient } from "components/editor/product-editor-client";

export const metadata = {
  title: "Design Editor",
  description: "Create a design on the canvas and save.",
};

export default function EditorPage() {
  return <ProductEditorClient />;
}

