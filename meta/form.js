/* =====================================================
   META/FORM.JS - Narayana Punjab Meta Pages Form & OTP Flow
   Shared logic for moga.html, dugri.html, and hsn.html
   ===================================================== */
(function (global) {
    'use strict';

    const CLASSES_BY_BRANCH = {
        'Amritsar Alpha City': ['E-KIDZ-N (Nursery)', 'E-KIDZ-PP1 (L.K.G)', 'E-KIDZ-PP2 (U.K.G)', 'E-CHAMPS-1', 'E-CHAMPS-2', 'E-CHAMPS-3', 'E-CHAMPS-4', 'E-CHAMPS-5', 'VI', 'VII', 'VIII', 'IX', 'XI'],
        'Amritsar Blue Valley': ['E-KIDZ-N (Nursery)', 'E-KIDZ-PP1 (L.K.G)', 'E-KIDZ-PP2 (U.K.G)', 'E-CHAMPS-1', 'E-CHAMPS-2', 'E-CHAMPS-3', 'E-CHAMPS-4', 'E-CHAMPS-5', 'VI', 'VII', 'VIII', 'IX', 'XI'],
        'Bathinda': ['E-KIDZ-N (Nursery)', 'E-KIDZ-PP1 (L.K.G)', 'E-KIDZ-PP2 (U.K.G)', 'E-CHAMPS-1', 'E-CHAMPS-2', 'E-CHAMPS-3', 'E-CHAMPS-4', 'E-CHAMPS-5', 'VI', 'VII', 'VIII', 'IX', 'X'],
        'Ludhiana HSN': ['E-KIDZ-N (Nursery)', 'E-KIDZ-PP1 (L.K.G)', 'E-KIDZ-PP2 (U.K.G)', 'E-CHAMPS-1', 'E-CHAMPS-2', 'E-CHAMPS-3', 'E-CHAMPS-4', 'E-CHAMPS-5', 'VI', 'VII', 'VIII', 'IX', 'XI'],
        'Ludhiana Chandigarh Road': ['E-KIDZ-N (Nursery)', 'E-KIDZ-PP1 (L.K.G)', 'E-KIDZ-PP2 (U.K.G)', 'E-CHAMPS-1', 'E-CHAMPS-2', 'E-CHAMPS-3', 'E-CHAMPS-4', 'E-CHAMPS-5', 'VI', 'VII', 'VIII', 'IX', 'XI'],
        'Ludhiana Dugri': ['E-KIDZ-N (Nursery)', 'E-KIDZ-PP1 (L.K.G)', 'E-KIDZ-PP2 (U.K.G)', 'E-CHAMPS-1', 'E-CHAMPS-2', 'E-CHAMPS-3', 'E-CHAMPS-4', 'E-CHAMPS-5', 'VI', 'VII', 'VIII', 'IX', 'XI'],
        'Moga - Mehme Wala Link Road': ['E-KIDZ-N (Nursery)', 'E-KIDZ-PP1 (L.K.G)', 'E-KIDZ-PP2 (U.K.G)', 'E-CHAMPS-1', 'E-CHAMPS-2', 'E-CHAMPS-3', 'E-CHAMPS-4', 'E-CHAMPS-5', 'VI', 'VII', 'VIII', 'IX'],
        'Mohali': ['E-KIDZ-N (Nursery)', 'E-KIDZ-PP1 (L.K.G)', 'E-KIDZ-PP2 (U.K.G)', 'E-CHAMPS-1', 'E-CHAMPS-2', 'E-CHAMPS-3', 'E-CHAMPS-4', 'E-CHAMPS-5', 'VI', 'VII', 'VIII', 'IX', 'XI'],
        'Patiala': ['E-KIDZ-N (Nursery)', 'E-KIDZ-PP1 (L.K.G)', 'E-KIDZ-PP2 (U.K.G)', 'E-CHAMPS-1', 'E-CHAMPS-2', 'E-CHAMPS-3', 'E-CHAMPS-4', 'E-CHAMPS-5', 'VI', 'VII', 'VIII']
    };

    const PAGE_DEFAULT_BRANCH = {
        'moga': 'Moga - Mehme Wala Link Road',
        'dugri': 'Ludhiana Dugri',
        'hsn': 'Ludhiana HSN',
        'heera': 'Ludhiana HSN',
        'amritsar-alpha': 'Amritsar Alpha City',
        'amritsar-blue': 'Amritsar Blue Valley',
        'bathinda': 'Bathinda',
        'chandigarh-road': 'Ludhiana Chandigarh Road',
        'mohali': 'Mohali',
        'patiala': 'Patiala'
    };

    function resolvePageDefaults(fallbackBranch) {
        let branch = fallbackBranch || '';
        if (typeof global.location !== 'undefined' && global.location.pathname) {
            const path = global.location.pathname.toLowerCase();
            const keys = Object.keys(PAGE_DEFAULT_BRANCH);
            for (let i = 0; i < keys.length; i++) {
                if (path.indexOf(keys[i]) !== -1) {
                    branch = PAGE_DEFAULT_BRANCH[keys[i]];
                    break;
                }
            }
        }
        return {
            city: 'Punjab',
            branch: branch,
            board: 'CBSE',
            reservationType: 'Day Scholar'
        };
    }

    function readUtmParams() {
        if (typeof global.location === 'undefined') {
            return { utmSource: '', utmMedium: '', utmCampaign: '' };
        }
        const params = new URLSearchParams(global.location.search);
        return {
            utmSource: params.get('utm_source') || '',
            utmMedium: params.get('utm_medium') || '',
            utmCampaign: params.get('utm_campaign') || ''
        };
    }

    function getClassesForBranch(branch, reservationType) {
        if (reservationType !== 'Day Scholar') return [];
        return CLASSES_BY_BRANCH[branch] || [];
    }

    function validateLeadForm(s) {
        if (!s.name || !s.name.trim()) return 'Please enter Student Name.';
        if (!/^[6-9][0-9]{9}$/.test((s.phone || '').trim())) {
            return 'Please enter a valid 10-digit mobile number starting with 6-9.';
        }
        if (s.parentEmail && s.parentEmail.trim() && !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(s.parentEmail.trim())) {
            return 'Please enter a valid email address.';
        }
        if (!s.city) return 'Please select State.';
        if (!s.branch || s.branch === 'Other Branch') return 'Please select Branch.';
        if (!s.board) return 'Please select Board.';
        if (!s.reservationType) return 'Please select Reservation Type.';
        if (!s.classes) return 'Please select Class.';
        return '';
    }

    function sendOTP(state, onSuccess, onError, onFinally) {
        const error = validateLeadForm(state);
        if (error) {
            if (onError) onError(error);
            if (onFinally) onFinally();
            return;
        }

        fetch('./send-otp.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: state.name.trim(),
                phone: state.phone.trim(),
                parent_email: (state.parentEmail || '').trim(),
                city: state.city,
                branch: state.branch,
                board: state.board,
                reservation_type: state.reservationType,
                classes: state.classes,
                utm_source: state.utmSource || '',
                utm_medium: state.utmMedium || '',
                utm_campaign: state.utmCampaign || '',
                redirect_from: state.redirectFrom || 'narayanaschoolspunjab'
            })
        })
            .then(function (res) { return res.json(); })
            .then(function (data) {
                if (data && data.status === true) {
                    if (onSuccess) onSuccess(String(data.lead_id || ''));
                } else {
                    if (onError) onError((data && data.message) || 'Something went wrong while sending OTP.');
                }
            })
            .catch(function () {
                if (onError) onError('Server error while sending OTP. Please try again.');
            })
            .finally(function () {
                if (onFinally) onFinally();
            });
    }

    function verifyOTP(state, onVerified, onError) {
        const userOtp = (state.otp || '').trim();
        if (!/^\d{6}$/.test(userOtp)) {
            if (onError) onError('Enter the 6-digit OTP.');
            return;
        }

        fetch('./verify-otp.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                phone: (state.phone || '').trim(),
                otp: userOtp,
                DBid: state.leadId || ''
            })
        })
            .then(function (res) { return res.json(); })
            .then(function (data) {
                if (data && data.status === true) {
                    if (onVerified) onVerified();
                } else {
                    if (onError) onError(((data && data.message) || 'Incorrect OTP') + ' ❌');
                }
            })
            .catch(function () {
                if (onError) onError('Server error — try again.');
            });
    }

    global.NarayanaMetaForm = {
        CLASSES_BY_BRANCH: CLASSES_BY_BRANCH,
        PAGE_DEFAULT_BRANCH: PAGE_DEFAULT_BRANCH,
        resolvePageDefaults: resolvePageDefaults,
        readUtmParams: readUtmParams,
        getClassesForBranch: getClassesForBranch,
        validateLeadForm: validateLeadForm,
        sendOTP: sendOTP,
        verifyOTP: verifyOTP
    };
})(typeof window !== 'undefined' ? window : globalThis);
