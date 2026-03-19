import { PlusIcon, TrashIcon } from "@heroicons/react/24/outline";
import { Input, Textarea } from "../ui/Input";
import { GlowButton } from "../ui/GlowButton";

interface CollectionEditorProps<T extends { id: string }> {
  items: T[];
  title: string;
  createItem: () => T;
  fields: Array<{ key: keyof T; label: string; type?: "textarea" }>;
  onChange: (items: T[]) => void;
}

export const CollectionEditor = <T extends { id: string }>({
  items,
  title,
  createItem,
  fields,
  onChange
}: CollectionEditorProps<T>) => {
  const updateItem = (id: string, key: keyof T, value: unknown) => {
    onChange(items.map((item) => (item.id === id ? { ...item, [key]: value } : item)));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">{title}</h3>
        <GlowButton type="button" variant="secondary" onClick={() => onChange([...items, createItem()])}>
          <PlusIcon className="h-4 w-4" />
          Add
        </GlowButton>
      </div>

      {items.map((item, index) => (
        <div key={item.id} className="rounded-[24px] border border-white/10 bg-black/20 p-4">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-white/55">
              {title} #{index + 1}
            </p>
            <button
              type="button"
              onClick={() => onChange(items.filter((current) => current.id !== item.id))}
              className="rounded-full border border-white/10 p-2 text-white/60 hover:text-white"
            >
              <TrashIcon className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {fields.map((field) => (
              <div key={String(field.key)} className={field.type === "textarea" ? "md:col-span-2" : ""}>
                {field.type === "textarea" ? (
                  <Textarea
                    placeholder={field.label}
                    value={String((item[field.key] as string | undefined) ?? "")}
                    onChange={(event) => updateItem(item.id, field.key, event.target.value)}
                  />
                ) : (
                  <Input
                    placeholder={field.label}
                    value={String((item[field.key] as string | undefined) ?? "")}
                    onChange={(event) => updateItem(item.id, field.key, event.target.value)}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

