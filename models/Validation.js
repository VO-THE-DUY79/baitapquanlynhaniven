export class Validation {
    required(value, idError, message) {
        if (value.trim() === "") {
            document.getElementById(idError).innerHTML = message;
            return false;
        } else {
            document.getElementById(idError).innerHTML = "";
            return true;
        }
    }

    minLength(value, min, idError, message) {
        if (value.trim().length < min) {
            document.getElementById(idError).innerHTML = message;
            return false;
        } else {
            document.getElementById(idError).innerHTML = "";
            return true;
        }
    }

    maxLength(value, max, idError, message) {
        if (value.trim().length > max) {
            document.getElementById(idError).innerHTML = message;
            return false;
        } else {
            document.getElementById(idError).innerHTML = "";
            return true;
        }
    }

    regex(value, regex, idError, message) {
        if (!value.match(regex)) {
            document.getElementById(idError).innerHTML = message;
            return false;
        } else {
            document.getElementById(idError).innerHTML = "";
            return true;
        }
    }
    //
    minValue(value, min, idError, message) {
        if (Number(value) < min) {
            document.getElementById(idError).innerHTML = message;
            return false;
        } else {
            document.getElementById(idError).innerHTML = "";
            return true;
        }
    }

    maxValue(value, max, idError, message) {
        if (Number(value) > max) {
            document.getElementById(idError).innerHTML = message;
            return false;
        } else {
            document.getElementById(idError).innerHTML = "";
            return true;
        }
    }
}
