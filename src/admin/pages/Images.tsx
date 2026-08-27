import { Card } from "../components/Fields";
import { ImagePicker } from "../components/ImagePicker";
import { useCms } from "../lib/cms";

export function Images() {
  const { content, setContent } = useCms();

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-[24px] font-bold text-gray-900">Imagens</h1>
        <p className="mt-1 text-[13px] text-gray-500">
          Envie um arquivo do computador ou cole a URL da imagem.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card title="Sobre nós">
          <ImagePicker
            value={content.about.image}
            onChange={(image) => setContent({ ...content, about: { ...content.about, image } })}
          />
        </Card>
        <Card title="Como funciona">
          <ImagePicker
            value={content.highlights.howImage}
            onChange={(howImage) =>
              setContent({
                ...content,
                highlights: { ...content.highlights, howImage },
              })
            }
          />
        </Card>
      </div>

      <Card title="Imagens dos serviços">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {content.services.items.map((item, i) => (
            <div key={`${item.title}-${i}`} className="rounded-xl border border-gray-100 p-3">
              <p className="mb-2 text-[12px] font-semibold">{item.title}</p>
              <ImagePicker
                value={item.img}
                onChange={(img) => {
                  const items = content.services.items.map((s, idx) =>
                    idx === i ? { ...s, img } : s,
                  );
                  setContent({ ...content, services: { ...content.services, items } });
                }}
              />
            </div>
          ))}
        </div>
      </Card>

      <Card title="Avatares dos depoimentos">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {content.testimonials.items.map((t, i) => (
            <div key={`${t.name}-${i}`} className="rounded-xl border border-gray-100 p-3">
              <p className="mb-2 truncate text-[12px] font-semibold">{t.name}</p>
              <ImagePicker
                variant="avatar"
                label="URL do avatar"
                value={t.avatar}
                onChange={(avatar) => {
                  const items = content.testimonials.items.map((item, idx) =>
                    idx === i ? { ...item, avatar } : item,
                  );
                  setContent({
                    ...content,
                    testimonials: { ...content.testimonials, items },
                  });
                }}
              />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
