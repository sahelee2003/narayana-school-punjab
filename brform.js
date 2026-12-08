function setFeeStructure(id, value) {
    const field = document.getElementById("feesStucture_" + id);
    if (field) {
        field.value = value;
    }
}

function setDownloadBrochure(id, value) {
    const field = document.getElementById("downloadBrochure_" + id);
    if (field) {
        field.value = value;
    }
}

function getQueryParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param) || "";
}

document.addEventListener("DOMContentLoaded", function () {
    const utmSource = getQueryParam("utm_source");
    const utmMedium = getQueryParam("utm_medium");
    const utmCampaign = getQueryParam("utm_campaign");

    ["1", "2", "3", "4", "5", "100"].forEach(function (id) {
        document.getElementById("utm_source_" + id).value = utmSource;
        document.getElementById("utm_medium_" + id).value = utmMedium;
        document.getElementById("utm_campaign_" + id).value = utmCampaign;
    });
});

function getReservationType(val, id) {
    if ($("#branch_" + id).val() === "Amritsar Alpha City") {
        $("#reservation_type_" + id).html('<option value="">Select Reservation Type</option><option value="Day Scholar">Day Scholar</option>');
    } else {
        $("#reservation_type_" + id).html('<option value="">Select Reservation Type</option><option value="Day Scholar">Day Scholar</option>');
    }
}

function getCourse(val, id) {
    const branch = $("#branch_" + id).val();
    const classesByBranch = {
        "Amritsar Alpha City": ["E-KIDZ-N (Nursery)", "E-KIDZ-PP1 (L.K.G)", "E-KIDZ-PP2 (U.K.G)", "E-CHAMPS-1", "E-CHAMPS-2", "E-CHAMPS-3", "E-CHAMPS-4", "E-CHAMPS-5", "VI", "VII", "VIII", "IX", "XI"],
        "Amritsar Blue Valley": ["E-KIDZ-N (Nursery)", "E-KIDZ-PP1 (L.K.G)", "E-KIDZ-PP2 (U.K.G)", "E-CHAMPS-1", "E-CHAMPS-2", "E-CHAMPS-3", "E-CHAMPS-4", "E-CHAMPS-5", "VI", "VII", "VIII", "IX", "XI"],
        "Bathinda": ["E-KIDZ-N (Nursery)", "E-KIDZ-PP1 (L.K.G)", "E-KIDZ-PP2 (U.K.G)", "E-CHAMPS-1", "E-CHAMPS-2", "E-CHAMPS-3", "E-CHAMPS-4", "E-CHAMPS-5", "VI", "VII", "VIII", "IX", "X"],
        "Ludhiana HSN": ["E-KIDZ-N (Nursery)", "E-KIDZ-PP1 (L.K.G)", "E-KIDZ-PP2 (U.K.G)", "E-CHAMPS-1", "E-CHAMPS-2", "E-CHAMPS-3", "E-CHAMPS-4", "E-CHAMPS-5", "VI", "VII", "VIII", "IX", "XI"],
        "Ludhiana Chandigarh Road": ["E-KIDZ-N (Nursery)", "E-KIDZ-PP1 (L.K.G)", "E-KIDZ-PP2 (U.K.G)", "E-CHAMPS-1", "E-CHAMPS-2", "E-CHAMPS-3", "E-CHAMPS-4", "E-CHAMPS-5", "VI", "VII", "VIII", "IX", "XI"],
        "Ludhiana Dugri": ["E-KIDZ-N (Nursery)", "E-KIDZ-PP1 (L.K.G)", "E-KIDZ-PP2 (U.K.G)", "E-CHAMPS-1", "E-CHAMPS-2", "E-CHAMPS-3", "E-CHAMPS-4", "E-CHAMPS-5", "VI", "VII", "VIII", "IX", "XI"],
        "Moga - Mehme Wala Link Road": ["E-KIDZ-N (Nursery)", "E-KIDZ-PP1 (L.K.G)", "E-KIDZ-PP2 (U.K.G)", "E-CHAMPS-1", "E-CHAMPS-2", "E-CHAMPS-3", "E-CHAMPS-4", "E-CHAMPS-5", "VI", "VII", "VIII", "IX"],
        "Mohali": ["E-KIDZ-N (Nursery)", "E-KIDZ-PP1 (L.K.G)", "E-KIDZ-PP2 (U.K.G)", "E-CHAMPS-1", "E-CHAMPS-2", "E-CHAMPS-3", "E-CHAMPS-4", "E-CHAMPS-5", "VI", "VII", "VIII", "IX", "XI"],
        "Patiala": ["E-KIDZ-N (Nursery)", "E-KIDZ-PP1 (L.K.G)", "E-KIDZ-PP2 (U.K.G)", "E-CHAMPS-1", "E-CHAMPS-2", "E-CHAMPS-3", "E-CHAMPS-4", "E-CHAMPS-5", "VI", "VII", "VIII"]
    };
    const selectedClasses = classesByBranch[branch];
    const classSelect = document.getElementById("class_" + id);

    if (!selectedClasses) {
        alert("Please select branch");
        return;
    }

    if (val !== "Day Scholar") {
        return;
    }

    classSelect.innerHTML = '<option value="">Select Class</option>';
    selectedClasses.forEach(function (className) {
        const option = document.createElement("option");
        option.value = className;
        option.textContent = className;
        classSelect.appendChild(option);
    });
}

function getRefresh(val, id) {
    $("#board_" + id).html('<option value="">Select Board</option><option value="CBSE">CBSE</option>');
    $("#reservation_type_" + id).html('<option value="">Select Reservation Type</option>');
    $("#class_" + id).html('<option value="">Select Class</option>');
}

const otpVerified = {};

function sendOTP(id) {
    const btn = document.querySelector(`#frm_admission_open_${id} button[onclick="sendOTP(${id})"]`);
    const btnText = btn.querySelector(".otp-btn-text");
    const sendingText = btn.querySelector(".otp-sending-text");
    const loader = btn.querySelector(".otp-loader");

    btn.disabled = true;
    btnText.classList.add("hidden");
    if (sendingText) sendingText.classList.remove("hidden");
    loader.classList.remove("hidden");

    const name = document.getElementById("name_" + id);
    const phone = document.getElementById("phone_" + id);
    const parentEmail = document.getElementById("parent_email_" + id);
    const city = document.getElementById("city_" + id);
    const branch = document.getElementById("branch_" + id);
    const board = document.getElementById("board_" + id);
    const reservationType = document.getElementById("reservation_type_" + id);
    const classes = document.getElementById("class_" + id);
    const utmSource = document.getElementById("utm_source_" + id);
    const utmMedium = document.getElementById("utm_medium_" + id);
    const utmCampaign = document.getElementById("utm_campaign_" + id);
    const redirectFrom = document.getElementById("redirect_from_" + id);

    if (name.value.trim() === "") {
        stopLoader();
        alert("Enter Name");
        return;
    } else if (!/^[6-9][0-9]{9}$/.test(phone.value)) {
        stopLoader();
        alert("Enter a valid phone number");
        return;
    } else if (city.value === "") {
        stopLoader();
        alert("Select City");
        return;
    } else if (branch.value === "") {
        stopLoader();
        alert("Select Branch");
        return;
    } else if (board.value === "") {
        stopLoader();
        alert("Select Board");
        return;
    } else if (reservationType.value === "") {
        stopLoader();
        alert("Select Reservation Type");
        return;
    } else if (classes.value === "") {
        stopLoader();
        alert("Select Class");
        return;
    }

    fetch("/send-otp.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            name: name.value,
            phone: phone.value,
            parent_email: parentEmail.value,
            city: city.value,
            branch: branch.value,
            board: board.value,
            reservation_type: reservationType.value,
            classes: classes.value,
            utm_source: utmSource.value,
            utm_medium: utmMedium.value,
            utm_campaign: utmCampaign.value,
            redirect_from: redirectFrom.value
        })
    })
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            if (data.status === true) {
                document.getElementById("DBid_" + id).value = data.lead_id;
                document.getElementById("otpSection_" + id).style.display = "block";
                document.getElementById("otp_message_" + id).innerHTML =
                    '<span class="inline-block text-green-700 text-sm font-medium">OTP sent successfully.</span>';
                document.getElementById("hidden_branch_" + id).value = branch.value;
                name.readOnly = true;
                phone.readOnly = true;
                parentEmail.readOnly = true;
                city.disabled = true;
                branch.disabled = true;
                board.disabled = true;
                reservationType.disabled = true;
                classes.disabled = true;
                document.getElementById("getOtpSection_" + id).style.display = "none";
                document.getElementById("verifyOtpBtn_" + id).style.display = "none";
                document.getElementById("about-get-btn-" + id).style.display = "block";
            } else {
                document.getElementById("otp_message_" + id).innerHTML =
                    '<span class="inline-block text-red-700 text-sm font-medium">' +
                    (data.message || "Something went wrong.") +
                    "</span>";
            }
        })
        .finally(stopLoader);

    function stopLoader() {
        btn.disabled = false;
        btnText.classList.remove("hidden");
        if (sendingText) sendingText.classList.add("hidden");
        loader.classList.add("hidden");
    }
}

function verifyOTP(id) {
    const phone = document.getElementById("phone_" + id).value.trim();
    const DBid = document.getElementById("DBid_" + id).value.trim();
    const userOTP = document.getElementById("otp_input_" + id).value.trim();
    const msgEl = document.getElementById("otp_message_" + id);

    if (!/^[6-9][0-9]{9}$/.test(phone)) {
        msgEl.innerHTML = '<span class="inline-block text-red-700 py-1.5 text-sm font-medium">Enter a valid phone first.</span>';
        return;
    }
    if (!/^\d{6}$/.test(userOTP)) {
        msgEl.innerHTML = '<span class="inline-block text-red-700 py-1.5 text-sm font-medium">Enter the 6-digit OTP.</span>';
        return;
    }

    msgEl.innerHTML = '<span class="inline-block text-gray-700 text-sm font-medium">Verifying...</span>';

    fetch("/verify-otp.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: phone, otp: userOTP, DBid: DBid })
    })
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            if (data && data.status === true) {
                otpVerified[id] = true;
                document.getElementById("otp_verified_" + id).value = "1";
                document.getElementById("otp_input_hidden_" + id).value = userOTP;
                msgEl.innerHTML =
                    '<span class="inline-block text-green-700 bg-green-50 rounded-lg px-3 py-1.5 text-sm font-medium">OTP Verified ✔</span>';
                document.getElementById("phone_" + id).readOnly = true;

                const verifyOtpBtn = document.getElementById("verifyOtpBtn_" + id);
                if (verifyOtpBtn) verifyOtpBtn.style.display = "none";

                const submitBtn = document.getElementById("about-get-btn-" + id);
                if (submitBtn) {
                    document.getElementById("otp_input_" + id).readOnly = true;
                    submitBtn.style.display = "block";
                }
            } else {
                otpVerified[id] = false;
                document.getElementById("otp_verified_" + id).value = "0";
                const reason = data && data.message ? data.message : "Incorrect OTP";
                msgEl.innerHTML =
                    '<span class="inline-block text-red-700 text-sm font-medium">' + reason + " ❌</span>";
            }
        })
        .catch(function (error) {
            console.error("verify-otp error:", error);
            otpVerified[id] = false;
            document.getElementById("otp_verified_" + id).value = "0";
            msgEl.innerHTML = "<span style='color:red;'>Server error — try again.</span>";
        });
}

function handleSubmit(id, event) {
    const verified = document.getElementById("otp_verified_" + id).value;
    if (verified === "1") return true;

    event.preventDefault();

    const phone = document.getElementById("phone_" + id).value;
    const otp = document.getElementById("otp_input_" + id).value;
    const DBid = document.getElementById("DBid_" + id).value;
    if (otp.length !== 6) {
        alert("Enter valid 6-digit OTP");
        return;
    }

    fetch("/verify-otp.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: phone, otp: otp, DBid: DBid })
    })
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            if (data.status) {
                document.getElementById("otp_verified_" + id).value = "1";
                document.getElementById("otp_message_" + id).innerHTML =
                    '<span class="inline-block text-green-700 text-sm font-medium">OTP Verified ✔</span>';
                document.getElementById("phone_" + id).readOnly = true;
                document.getElementById("otp_input_" + id).readOnly = true;
                document.getElementById("frm_admission_open_" + id).submit();
            } else {
                document.getElementById("otp_message_" + id).innerHTML =
                    '<span class="inline-block text-red-700 text-sm font-medium">Invalid OTP ❌</span>';
            }
        });
}

(function () {
    const branches = [
        ["Amritsar Alpha City", "Amritsar Alpha City"],
        ["Amritsar Blue Valley", "Amritsar Blue Valley"],
        ["Bathinda", "Bathinda"],
        ["Ludhiana HSN", "Ludhiana HSN"],
        ["Ludhiana Chandigarh Road", "Ludhiana Chandigarh Road"],
        ["Ludhiana Dugri", "Ludhiana Dugri"],
        ["Moga - Mehme Wala Link Road", "Moga - Mehme Wala Link Road"],
        ["Mohali", "Mohali"],
        ["Patiala", "Patiala"]
    ];

    function addOption(select, label, value) {
        select.add(new Option(label, value));
    }

    function initializeForm(form) {
        const formMatch = form.id.match(/_(\d+)$/);
        if (!formMatch) return;

        const id = formMatch[1];
        const branchSelect = document.getElementById("branch_" + id);
        if (!branchSelect) {
            console.error("Branch selector not found for form " + form.id);
            return;
        }

        const pageBranches = Array.from(branchSelect.options)
            .filter(function (option) {
                return option.value !== "";
            })
            .map(function (option) {
                return { label: option.textContent, value: option.value };
            });
        if (!pageBranches.length) {
            console.error("Primary branch is not configured for form " + form.id);
            return;
        }

        const placeholderOption = branchSelect.options[0].cloneNode(true);
        branchSelect.replaceChildren(placeholderOption);
        pageBranches.forEach(function (branch) {
            addOption(branchSelect, branch.label, branch.value);
        });
        addOption(branchSelect, "Other Branch", "Other Branch");

        branchSelect.addEventListener("change", function () {
            if (branchSelect.value !== "Other Branch") return;

            const placeholder = branchSelect.options[0].cloneNode(true);
            branchSelect.replaceChildren(placeholder);
            branches.forEach(function (branch) {
                addOption(branchSelect, branch[0], branch[1]);
            });
            getRefresh("", id);

            setTimeout(function () {
                branchSelect.focus();
                if (typeof branchSelect.showPicker === "function") {
                    branchSelect.showPicker();
                }
            }, 100);
        });
    }

    document.addEventListener("DOMContentLoaded", function () {
        document.querySelectorAll('form[id^="frm_admission_open_"]').forEach(initializeForm);
    });
})();
