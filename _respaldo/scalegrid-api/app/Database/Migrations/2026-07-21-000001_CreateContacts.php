<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

class CreateContacts extends Migration
{
    public function up(): void
    {
        $this->forge->addField([
            'id'         => ['type' => 'INT', 'constraint' => 11, 'unsigned' => true, 'auto_increment' => true],
            'name'       => ['type' => 'VARCHAR', 'constraint' => 120],
            'company'    => ['type' => 'VARCHAR', 'constraint' => 120, 'null' => true],
            'email'      => ['type' => 'VARCHAR', 'constraint' => 190],
            'service'    => ['type' => 'VARCHAR', 'constraint' => 80, 'null' => true],
            'budget'     => ['type' => 'VARCHAR', 'constraint' => 40, 'null' => true],
            'message'    => ['type' => 'TEXT'],
            'lang'       => ['type' => 'VARCHAR', 'constraint' => 5, 'default' => 'es'],
            'ip_address' => ['type' => 'VARCHAR', 'constraint' => 45, 'null' => true],
            'status'     => ['type' => 'VARCHAR', 'constraint' => 20, 'default' => 'new'],
            'created_at' => ['type' => 'DATETIME', 'null' => true],
            'updated_at' => ['type' => 'DATETIME', 'null' => true],
        ]);
        $this->forge->addPrimaryKey('id');
        $this->forge->addKey('email');
        $this->forge->addKey('created_at');
        $this->forge->createTable('contacts', true, $this->db->DBDriver === 'MySQLi' ? ['ENGINE' => 'InnoDB'] : []);
    }

    public function down(): void
    {
        $this->forge->dropTable('contacts', true);
    }
}
