<?php
// This file provides a direct link to the migration plan document

// Get the base URL
$protocol = isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on' ? 'https' : 'http';
$host = $_SERVER['HTTP_HOST'];
$baseUrl = $protocol . '://' . $host;

// Path to the migration plan document
$migrationPlanPath = dirname($_SERVER['DOCUMENT_ROOT'] . $_SERVER['PHP_SELF']) . '/../stateduc_migration.md';
$migrationPlanUrl = $baseUrl . dirname($_SERVER['PHP_SELF']) . '/../stateduc_migration.md';

// Check if the file exists
$fileExists = file_exists($migrationPlanPath);
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>StatEduc Migration Plan</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            margin: 0;
            padding: 20px;
            color: #333;
        }
        .container {
            max-width: 800px;
            margin: 0 auto;
            background-color: #f9f9f9;
            padding: 20px;
            border-radius: 5px;
            box-shadow: 0 0 10px rgba(0,0,0,0.1);
        }
        h1 {
            color: #2c3e50;
            text-align: center;
        }
        .btn {
            display: inline-block;
            background-color: #3498db;
            color: white;
            padding: 10px 20px;
            text-decoration: none;
            border-radius: 5px;
            transition: background-color 0.3s;
            margin-right: 10px;
        }
        .btn:hover {
            background-color: #2980b9;
        }
        .note {
            background-color: #ffffcc;
            padding: 10px;
            border-left: 4px solid #ffcc00;
            margin-top: 20px;
        }
        .error {
            background-color: #ffcccc;
            padding: 10px;
            border-left: 4px solid #ff0000;
            margin-top: 20px;
        }
        pre {
            background-color: #f5f5f5;
            padding: 15px;
            border-radius: 5px;
            overflow-x: auto;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>StatEduc Migration Plan</h1>
        
        <?php if ($fileExists): ?>
            <p>
                The comprehensive migration plan for converting the StatEduc application from its current PHP implementation to Laravel 9 and Vue 2 is available in the root directory of the project.
            </p>
            <p>
                <a href="../stateduc_migration.md" class="btn">View Migration Plan</a>
                <a href="migration_plan.html" class="btn">Static HTML Version</a>
            </p>
            <div class="note">
                <strong>Note:</strong> The migration plan is stored as a Markdown (.md) file. You may need a Markdown viewer or editor to properly view the formatted content. Alternatively, you can open it with any text editor.
            </div>
            
            <h2>File Location</h2>
            <p>The migration plan is located at:</p>
            <pre><?php echo realpath(dirname(__FILE__) . '/../stateduc_migration.md'); ?></pre>
            
        <?php else: ?>
            <div class="error">
                <strong>Error:</strong> The migration plan file could not be found at the expected location.
            </div>
            <p>
                The migration plan should be located at:
            </p>
            <pre><?php echo $migrationPlanPath; ?></pre>
            
            <p>
                Please ensure that the file exists at this location or contact your system administrator for assistance.
            </p>
        <?php endif; ?>
    </div>
</body>
</html>