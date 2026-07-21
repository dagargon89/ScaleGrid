<?php

namespace App\Database\Seeds;

use CodeIgniter\Database\Seeder;

class PortfolioSeeder extends Seeder
{
    public function run(): void
    {
        $now = date('Y-m-d H:i:s');

        $cases = [
            [
                'slug' => 'atlas-fintech', 'category' => 'corp', 'client' => 'Atlas Fintech', 'year' => '2025',
                'title_es' => 'Atlas Fintech — Portal institucional', 'title_en' => 'Atlas Fintech — Institutional Portal',
                'summary_es' => 'Rediseño completo con SEO técnico y CMS a la medida.', 'summary_en' => 'Full redesign with technical SEO and custom CMS.',
                'challenge_es' => 'Portal lento, difícil de actualizar y casi invisible en Google.', 'challenge_en' => 'Slow portal, hard to update and nearly invisible on Google.',
                'solution_es' => 'Arquitectura headless con CMS autoservicio y SEO técnico riguroso.', 'solution_en' => 'Headless architecture with self-service CMS and rigorous technical SEO.',
                'results_es' => ['+214% de tráfico orgánico en 6 meses', 'LCP de 1.2s', 'Autonomía del equipo de marketing'],
                'results_en' => ['+214% organic traffic in 6 months', '1.2s LCP', 'Marketing team autonomy'],
                'stack' => ['Next.js', 'TypeScript', 'Headless CMS', 'Cloudflare', 'PostgreSQL'],
                'metric1_val' => '+214%', 'metric1_es' => 'tráfico orgánico', 'metric1_en' => 'organic traffic',
                'metric2_val' => '1.2s', 'metric2_es' => 'LCP', 'metric2_en' => 'LCP', 'sort_order' => 1,
            ],
            [
                'slug' => 'vertex-labs', 'category' => 'mvp', 'client' => 'Vertex Labs', 'year' => '2025',
                'title_es' => 'Vertex Labs — Plataforma SaaS', 'title_en' => 'Vertex Labs — SaaS Platform',
                'summary_es' => 'MVP con auth, billing e integraciones en 6 semanas.', 'summary_en' => 'MVP with auth, billing and integrations in 6 weeks.',
                'challenge_es' => 'Validar el SaaS y levantar ronda sin producto que mostrar.', 'challenge_en' => 'Validate the SaaS and raise a round with no product to show.',
                'solution_es' => 'MVP funcional en 6 semanas con base lógica escalable.', 'solution_en' => 'Functional MVP in 6 weeks with a scalable logic foundation.',
                'results_es' => ['De idea a producción en 6 semanas', 'Ronda pre-seed cerrada', '$0 → $1M ARR año 1'],
                'results_en' => ['Idea to production in 6 weeks', 'Pre-seed round closed', '$0 → $1M ARR year 1'],
                'stack' => ['React', 'Node.js', 'Stripe', 'PostgreSQL', 'AWS'],
                'metric1_val' => '6 sem', 'metric1_es' => 'a producción', 'metric1_en' => 'to production',
                'metric2_val' => '$0→1M', 'metric2_es' => 'ARR año 1', 'metric2_en' => 'ARR year 1', 'sort_order' => 2,
            ],
            [
                'slug' => 'quantum-health', 'category' => 'corp', 'client' => 'Quantum Health', 'year' => '2024',
                'title_es' => 'Quantum Health — Web corporativa', 'title_en' => 'Quantum Health — Corporate Web',
                'summary_es' => 'Infraestructura HIPAA-ready, modular y multilenguaje.', 'summary_en' => 'HIPAA-ready, modular, multilingual infrastructure.',
                'challenge_es' => 'Web modular, multilenguaje y lista para normativas de datos.', 'challenge_en' => 'Modular, multilingual site ready for data regulations.',
                'solution_es' => 'Infraestructura HIPAA-ready en 5 idiomas con deploys sin downtime.', 'solution_en' => 'HIPAA-ready infrastructure in 5 languages with zero-downtime deploys.',
                'results_es' => ['99.9% de uptime', 'Cobertura en 5 idiomas', 'Lista para auditorías'],
                'results_en' => ['99.9% uptime', 'Coverage in 5 languages', 'Audit-ready'],
                'stack' => ['Astro', 'TypeScript', 'i18n', 'Docker', 'GCP'],
                'metric1_val' => '99.9%', 'metric1_es' => 'uptime', 'metric1_en' => 'uptime',
                'metric2_val' => '5 idiomas', 'metric2_es' => 'cobertura', 'metric2_en' => 'coverage', 'sort_order' => 3,
            ],
            [
                'slug' => 'meridian', 'category' => 'mvp', 'client' => 'Meridian', 'year' => '2024',
                'title_es' => 'Meridian — Marketplace logístico', 'title_en' => 'Meridian — Logistics Marketplace',
                'summary_es' => 'APIs de pagos y geolocalización en tiempo real.', 'summary_en' => 'Real-time payment and geolocation APIs.',
                'challenge_es' => 'Conectar oferta y demanda en tiempo real con pagos y ubicación.', 'challenge_en' => 'Connect supply and demand in real time with payments and location.',
                'solution_es' => 'APIs en tiempo real sobre arquitectura Go con caché en Redis.', 'solution_en' => 'Real-time APIs on a Go architecture with Redis caching.',
                'results_es' => ['+12k usuarios beta', '4.8★ de satisfacción', 'Ubicación en vivo baja latencia'],
                'results_en' => ['+12k beta users', '4.8★ satisfaction', 'Low-latency live tracking'],
                'stack' => ['React', 'Go', 'PostgreSQL', 'Mapbox', 'Redis'],
                'metric1_val' => '+12k', 'metric1_es' => 'usuarios beta', 'metric1_en' => 'beta users',
                'metric2_val' => '4.8★', 'metric2_es' => 'satisfacción', 'metric2_en' => 'satisfaction', 'sort_order' => 4,
            ],
            [
                'slug' => 'northwind', 'category' => 'corp', 'client' => 'Northwind', 'year' => '2024',
                'title_es' => 'Northwind — Web institucional', 'title_en' => 'Northwind — Institutional Web',
                'summary_es' => 'Presencia global con portal de inversionistas y prensa.', 'summary_en' => 'Global presence with investor and press portal.',
                'challenge_es' => 'Proyectar autoridad con portal de inversionistas y sala de prensa.', 'challenge_en' => 'Project authority with an investor portal and press room.',
                'solution_es' => 'Web institucional global con portal seguro y sala de prensa.', 'solution_en' => 'Global institutional site with secure portal and press room.',
                'results_es' => ['+180% en leads B2B', 'TTFB de 0.9s', 'Portal de inversionistas seguro'],
                'results_en' => ['+180% B2B leads', '0.9s TTFB', 'Secure investor portal'],
                'stack' => ['Next.js', 'TypeScript', 'Headless CMS', 'Vercel', 'PostgreSQL'],
                'metric1_val' => '+180%', 'metric1_es' => 'leads B2B', 'metric1_en' => 'B2B leads',
                'metric2_val' => '0.9s', 'metric2_es' => 'TTFB', 'metric2_en' => 'TTFB', 'sort_order' => 5,
            ],
            [
                'slug' => 'axiom', 'category' => 'mvp', 'client' => 'Axiom', 'year' => '2023',
                'title_es' => 'Axiom — App de aprendizaje', 'title_en' => 'Axiom — Learning App',
                'summary_es' => 'MVP móvil-first con contenido modular y analítica.', 'summary_en' => 'Mobile-first MVP with modular content and analytics.',
                'challenge_es' => 'Validar una app móvil-first con contenido modular y analítica.', 'challenge_en' => 'Validate a mobile-first app with modular content and analytics.',
                'solution_es' => 'MVP móvil-first con contenido reutilizable y analítica desde el día uno.', 'solution_en' => 'Mobile-first MVP with reusable content and analytics from day one.',
                'results_es' => ['A beta en 8 semanas', '+9k usuarios el primer mes', 'Analítica de uso en vivo'],
                'results_en' => ['To beta in 8 weeks', '+9k users in the first month', 'Live usage analytics'],
                'stack' => ['React Native', 'Node.js', 'PostgreSQL', 'Analytics', 'AWS'],
                'metric1_val' => '8 sem', 'metric1_es' => 'a beta', 'metric1_en' => 'to beta',
                'metric2_val' => '+9k', 'metric2_es' => 'usuarios mes 1', 'metric2_en' => 'users month 1', 'sort_order' => 6,
            ],
        ];

        foreach ($cases as $c) {
            // JSON columns encoded manually (Seeder writes via the query builder,
            // so Model casts don't apply here).
            $c['results_es']  = json_encode($c['results_es'], JSON_UNESCAPED_UNICODE);
            $c['results_en']  = json_encode($c['results_en'], JSON_UNESCAPED_UNICODE);
            $c['stack']       = json_encode($c['stack'], JSON_UNESCAPED_UNICODE);
            $c['is_published'] = 1;
            $c['created_at']  = $now;
            $c['updated_at']  = $now;

            $this->db->table('portfolio_cases')->ignore(true)->insert($c);
        }
    }
}
