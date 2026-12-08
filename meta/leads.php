<?php
session_start();
$phone = $_POST['phone'] ?? '';
$user_otp = $_POST['otp_input'] ?? '';

if (!isset($_SESSION['otp'][$phone]) || $_SESSION['otp'][$phone] != $user_otp) {
    echo "<script>alert('OTP verification failed'); window.location='./moga.html';</script>";
    exit;
}
unset($_SESSION['otp'][$phone]);

if (isset($phone) && $phone != '') {
    $name = (isset($_POST['name']) && $_POST['name'] != '') ? $_POST['name'] : '';
    $branch = (isset($_POST['branch']) && $_POST['branch'] != '') ? $_POST['branch'] : '';
    $from_for = (isset($_POST['from_for']) && $_POST['from_for'] != '') ? $_POST['from_for'] : '';
    $feesStucture = (isset($_POST['feesStucture']) && $_POST['feesStucture'] != '') ? $_POST['feesStucture'] : 'NO';

    if ($name != '') {
        $branchQuery = urlencode($branch);
        if ($from_for == 'feesstructure') {
            if (isset($_POST['downloadBrochure']) && $_POST['downloadBrochure'] == 'YES') {
                header("Location: thankyou.php?branch=" . $branchQuery . "&download=YES");
                exit;
            } elseif ($feesStucture == 'YES') {
                header("Location: thankyou.php?branch=" . $branchQuery . "&feesstructure=" . urlencode($feesStucture));
                exit;
            } else {
                header("Location: thankyou.php?branch=" . $branchQuery);
                exit;
            }
        } else {
            if (isset($_POST['downloadBrochure']) && $_POST['downloadBrochure'] == 'YES') {
                header("Location: thankyou.php?download=YES");
                exit;
            } elseif ($feesStucture == 'YES') {
                header("Location: thankyou.php?branch=" . $branchQuery . "&feesstructure=" . urlencode($feesStucture));
                exit;
            } else {
                header("Location: thankyou.php");
                exit;
            }
        }
    } else {
        echo "<script language='javascript' type='text/javascript'>alert('Name is required.'); window.location='./moga.html';</script>";
    }
} else {
    echo "<script language='javascript' type='text/javascript'>alert('Invalid request.'); window.location='./moga.html';</script>";
}
?>
