<?php
// Sesuaikan jalur berikut dengan lokasi Midtrans.php di proyekmu
require_once dirname(__FILE__) . '/midtrans-php-master/Midtrans.php';

// Konfigurasi Server Key & Environment (false = Sandbox, true = Production)
\Midtrans\Config::$serverKey = 'YOUR_SERVER_KEY';
\Midtrans\Config::$isProduction = false;
\Midtrans\Config::$isSanitized = true;
\Midtrans\Config::$is3ds = true;

$items = isset($_POST['items']) ? json_decode($_POST['items'], true) : [];
$grossAmount = isset($_POST['total']) ? (int) $_POST['total'] : 0;

$params = [
    'transaction_details' => [
        'order_id' => 'ORDER-' . uniqid() . '-' . rand(100, 999),
        'gross_amount' => $grossAmount,
    ],
    'item_details' => $items,
    'customer_details' => [
        'first_name' => $_POST['name'] ?? '',
        'email' => $_POST['email'] ?? '',
        'phone' => $_POST['phone'] ?? '',
    ],
];

$snapToken = \Midtrans\Snap::getSnapToken($params);
echo $snapToken;