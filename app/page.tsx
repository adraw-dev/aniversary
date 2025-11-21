import { Hero } from "@/components/hero";
import { MemorySection } from "@/components/memory-section";
import { FinalMessage } from "@/components/final-message";

export default function Home() {
  const memories = [
    {
      title: "El Comienzo",
      description:
        "Recuerdo perfectamente cuando nos conocimos. Esos primeros momentos donde todo era nuevo y emocionante. Quién diría que llegaríamos tan lejos juntos.",
      images: ["/begining.jpg?height=800&width=600"],
      layout: "left" as const,
    },
    {
      title: "Nuestras Aventuras",
      description:
        "Desde viajes improvisados hasta tardes tranquilas en casa. Cada momento contigo se convierte en una aventura que atesoro en mi corazón.",
      images: ["/aventures.jpg?height=800&width=600"],
      layout: "right" as const,
    },
    {
      title: "Creciendo Juntos",
      description:
        "Hemos madurado, cambiado y aprendido tanto el uno del otro. Lo mejor de todo ha sido ver cómo nos apoyamos en cada paso del camino.",
      images: [
        "/growing.jpg?height=600&width=800",
      ],
      layout: "left" as const,
    },
    {
      title: "Con nuestras hijas",
      description:
        "Quien se iva a imaginar que formaríamos una familia tan hermosa juntos.",
      images: [
        "/childrens.jpg?height=600&width=800",
        "/children.jpg?height=600&width=800",
      ],
      layout: "center" as const,
    },
    {
      title: "Nuestros Logros",
      description:
        "Celebrar tus victorias como mías y saber que siempre estás ahí para celebrar las mías. Somos el mejor equipo.",
      images: ["/logros.jpg?height=800&width=600"],
      layout: "right" as const,
    },
  ];

  return (
    <main className="flex flex-col min-h-screen">
      <Hero />

      <div className="flex flex-col gap-10 pb-20">
        {memories.map((memory, index) => (
          <MemorySection
            key={index}
            index={index}
            title={memory.title}
            description={memory.description}
            images={memory.images}
            layout={memory.layout}
          />
        ))}
      </div>

      <FinalMessage />
    </main>
  );
}
