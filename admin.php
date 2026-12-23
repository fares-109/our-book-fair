<?php
// owner page: shows the database tables (password protected)
require __DIR__ . '/api/db.php';
if (($_SERVER['PHP_AUTH_PW'] ?? '') !== ADMIN_PASSWORD) {
    header('WWW-Authenticate: Basic realm="Book Fair Admin"');
    http_response_code(401);
    exit('Password required');
}
?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" lang="en" xml:lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Admin | Our Book Fair</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <main class="section">
    <div class="container">
      <h1>Admin</h1>
<?php foreach (['orders', 'order_items', 'requests', 'messages'] as $table):
    $rows = $db->query("SELECT * FROM $table ORDER BY id DESC LIMIT 50")->fetch_all(MYSQLI_ASSOC); ?>
      <h2 class="spaced"><?= $table ?></h2>
      <div class="table-wrap">
        <table class="events-table">
<?php if ($rows): ?>
          <tr><?php foreach (array_keys($rows[0]) as $col) echo "<th>$col</th>"; ?></tr>
<?php foreach ($rows as $row): ?>
          <tr><?php foreach ($row as $v) echo '<td>' . htmlspecialchars((string)$v) . '</td>'; ?></tr>
<?php endforeach; else: ?>
          <tr><td>No data yet</td></tr>
<?php endif; ?>
        </table>
      </div>
<?php endforeach; ?>
    </div>
  </main>
</body>
</html>
