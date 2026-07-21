<?php

namespace App\Database\Seeds;

use CodeIgniter\Database\Seeder;

class ArticleSeeder extends Seeder
{
    public function run(): void
    {
        $now = date('Y-m-d H:i:s');

        $rows = [
            [
                'slug' => 'arquitectura-modular-que-escala', 'category' => 'arquitectura',
                'author' => 'ScaleGrid Tech', 'read_min' => 6,
                'title_es' => 'Arquitectura modular: por qué tu sitio debe crecer sin reescribirse',
                'title_en' => 'Modular architecture: why your site should grow without rewrites',
                'excerpt_es' => 'La mayoría de los sitios se vuelven inmantenibles porque nacieron sin estructura. Aquí explico cómo diseñar módulos que escalan.',
                'excerpt_en' => 'Most sites become unmaintainable because they were born without structure. Here is how to design modules that scale.',
                'body_es' => "Cuando un proyecto empieza, todo cabe en un archivo. El problema aparece seis meses después, cuando cada cambio rompe tres cosas y nadie recuerda por qué. La causa casi siempre es la misma: el sitio nació sin una arquitectura pensada para crecer.\n\nUna arquitectura modular divide el sistema en piezas con responsabilidades claras. Cada módulo hace una cosa, expone una interfaz y no conoce los detalles internos de los demás.\n\nEn la práctica esto significa: componentes reutilizables, una capa de datos separada de la presentación y contratos explícitos entre partes.\n\nLa regla que sigo: si un cambio de negocio te obliga a modificar código en cinco lugares distintos, tu arquitectura te está cobrando intereses.",
                'body_en' => "When a project starts, everything fits in one file. The problem shows up six months later, when every change breaks three things and nobody remembers why.\n\nA modular architecture splits the system into pieces with clear responsibilities. Each module does one thing, exposes an interface and doesn't know the internals of the others.\n\nIn practice this means: reusable components, a data layer separated from presentation, and explicit contracts between parts.\n\nThe rule I follow: if a business change forces you to edit code in five different places, your architecture is charging you interest.",
                'is_published' => 1, 'published_at' => '2026-06-12 09:00:00',
            ],
            [
                'slug' => 'core-web-vitals-en-verde', 'category' => 'performance',
                'author' => 'ScaleGrid Tech', 'read_min' => 5,
                'title_es' => 'Core Web Vitals en verde: qué mueve realmente la aguja',
                'title_en' => 'Core Web Vitals in the green: what actually moves the needle',
                'excerpt_es' => 'No todo optimizar es igual. Estas son las tres métricas que Google mira y qué hacer con cada una.',
                'excerpt_en' => 'Not all optimization is equal. These are the three metrics Google looks at and what to do with each.',
                'body_es' => "Google mide la experiencia real de tus usuarios con tres métricas: LCP, INP y CLS.\n\nEl error común es optimizar a ciegas. Antes de tocar nada, mide con datos de campo, no solo de laboratorio.\n\nPara LCP: sirve las imágenes en el tamaño correcto. Para INP: reduce el JavaScript que bloquea el hilo principal. Para CLS: reserva el espacio de imágenes antes de que carguen.\n\nTener las tres en verde se traduce en mejor posicionamiento y menos gente que abandona.",
                'body_en' => "Google measures your users' real experience with three metrics: LCP, INP and CLS.\n\nThe common mistake is optimizing blindly. Before touching anything, measure with field data, not just lab data.\n\nFor LCP: serve images at the right size. For INP: reduce JavaScript that blocks the main thread. For CLS: reserve space for images before they load.\n\nGetting all three green translates into better rankings and fewer people leaving.",
                'is_published' => 1, 'published_at' => '2026-05-28 09:00:00',
            ],
            [
                'slug' => 'mvp-sin-deuda-tecnica', 'category' => 'producto',
                'author' => 'ScaleGrid Tech', 'read_min' => 7,
                'title_es' => 'Cómo construir un MVP rápido sin heredar deuda técnica',
                'title_en' => 'How to build a fast MVP without inheriting technical debt',
                'excerpt_es' => 'Velocidad y calidad no están peleadas. La clave está en qué recortas y qué nunca negocias.',
                'excerpt_en' => 'Speed and quality aren\'t enemies. The key is what you cut and what you never negotiate.',
                'body_es' => "Un MVP no es una excusa para escribir código descartable. Es la primera versión de algo que, si funciona, vas a hacer crecer.\n\nLo que sí puedes recortar: features secundarias, casos borde raros, personalización excesiva.\n\nLo que nunca negocio: el modelo de datos, la autenticación y los límites del sistema.\n\nEl MVP correcto se ve simple por fuera y es sólido por dentro.",
                'body_en' => "An MVP is not an excuse to write throwaway code. It's the first version of something that, if it works, you'll grow.\n\nWhat you can cut: secondary features, rare edge cases, excessive customization.\n\nWhat I never negotiate: the data model, authentication and system boundaries.\n\nThe right MVP looks simple on the outside and is solid on the inside.",
                'is_published' => 1, 'published_at' => '2026-05-09 09:00:00',
            ],
        ];

        foreach ($rows as &$r) {
            $r['created_at'] = $now;
            $r['updated_at'] = $now;
        }

        // Idempotente: reemplaza por slug.
        $this->db->table('articles')->ignore(true)->insertBatch($rows);
    }
}
