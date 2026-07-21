<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

class CreateArticles extends Migration
{
    public function up(): void
    {
        $this->forge->addField([
            'id'           => ['type' => 'INT', 'constraint' => 11, 'unsigned' => true, 'auto_increment' => true],
            'slug'         => ['type' => 'VARCHAR', 'constraint' => 190],
            'category'     => ['type' => 'VARCHAR', 'constraint' => 60, 'default' => 'general'],
            'author'       => ['type' => 'VARCHAR', 'constraint' => 120, 'default' => 'ScaleGrid Tech'],
            'read_min'     => ['type' => 'INT', 'constraint' => 4, 'unsigned' => true, 'default' => 5],
            'title_es'     => ['type' => 'VARCHAR', 'constraint' => 220],
            'title_en'     => ['type' => 'VARCHAR', 'constraint' => 220, 'null' => true],
            'excerpt_es'   => ['type' => 'VARCHAR', 'constraint' => 320, 'null' => true],
            'excerpt_en'   => ['type' => 'VARCHAR', 'constraint' => 320, 'null' => true],
            'body_es'      => ['type' => 'MEDIUMTEXT', 'null' => true],
            'body_en'      => ['type' => 'MEDIUMTEXT', 'null' => true],
            'is_published' => ['type' => 'TINYINT', 'constraint' => 1, 'default' => 1],
            'published_at' => ['type' => 'DATETIME', 'null' => true],
            'created_at'   => ['type' => 'DATETIME', 'null' => true],
            'updated_at'   => ['type' => 'DATETIME', 'null' => true],
        ]);
        $this->forge->addPrimaryKey('id');
        $this->forge->addUniqueKey('slug');
        $this->forge->addKey('is_published');
        $this->forge->addKey('published_at');
        $this->forge->createTable('articles', true, $this->db->DBDriver === 'MySQLi' ? ['ENGINE' => 'InnoDB'] : []);
    }

    public function down(): void
    {
        $this->forge->dropTable('articles', true);
    }
}
