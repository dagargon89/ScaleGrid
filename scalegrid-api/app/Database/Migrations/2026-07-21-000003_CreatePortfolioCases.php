<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

class CreatePortfolioCases extends Migration
{
    public function up(): void
    {
        $this->forge->addField([
            'id'           => ['type' => 'INT', 'constraint' => 11, 'unsigned' => true, 'auto_increment' => true],
            'slug'         => ['type' => 'VARCHAR', 'constraint' => 190],
            'category'     => ['type' => 'VARCHAR', 'constraint' => 30, 'default' => 'corp'],
            'client'       => ['type' => 'VARCHAR', 'constraint' => 120],
            'year'         => ['type' => 'VARCHAR', 'constraint' => 8, 'null' => true],
            'cover'        => ['type' => 'VARCHAR', 'constraint' => 255, 'null' => true],
            'title_es'     => ['type' => 'VARCHAR', 'constraint' => 220],
            'title_en'     => ['type' => 'VARCHAR', 'constraint' => 220, 'null' => true],
            'summary_es'   => ['type' => 'VARCHAR', 'constraint' => 320, 'null' => true],
            'summary_en'   => ['type' => 'VARCHAR', 'constraint' => 320, 'null' => true],
            'challenge_es' => ['type' => 'TEXT', 'null' => true],
            'challenge_en' => ['type' => 'TEXT', 'null' => true],
            'solution_es'  => ['type' => 'TEXT', 'null' => true],
            'solution_en'  => ['type' => 'TEXT', 'null' => true],
            // JSON columns: results (["+214% ...", ...]) and stack (["Next.js", ...])
            'results_es'   => ['type' => 'JSON', 'null' => true],
            'results_en'   => ['type' => 'JSON', 'null' => true],
            'stack'        => ['type' => 'JSON', 'null' => true],
            'metric1_val'  => ['type' => 'VARCHAR', 'constraint' => 20, 'null' => true],
            'metric1_es'   => ['type' => 'VARCHAR', 'constraint' => 60, 'null' => true],
            'metric1_en'   => ['type' => 'VARCHAR', 'constraint' => 60, 'null' => true],
            'metric2_val'  => ['type' => 'VARCHAR', 'constraint' => 20, 'null' => true],
            'metric2_es'   => ['type' => 'VARCHAR', 'constraint' => 60, 'null' => true],
            'metric2_en'   => ['type' => 'VARCHAR', 'constraint' => 60, 'null' => true],
            'sort_order'   => ['type' => 'INT', 'constraint' => 4, 'default' => 0],
            'is_published' => ['type' => 'TINYINT', 'constraint' => 1, 'default' => 1],
            'created_at'   => ['type' => 'DATETIME', 'null' => true],
            'updated_at'   => ['type' => 'DATETIME', 'null' => true],
        ]);
        $this->forge->addPrimaryKey('id');
        $this->forge->addUniqueKey('slug');
        $this->forge->addKey('is_published');
        $this->forge->addKey('sort_order');
        $this->forge->createTable('portfolio_cases', true, $this->db->DBDriver === 'MySQLi' ? ['ENGINE' => 'InnoDB'] : []);
    }

    public function down(): void
    {
        $this->forge->dropTable('portfolio_cases', true);
    }
}
