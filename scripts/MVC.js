// Model
class TravelCostModel {
    calculate(amount, rate) {
        return amount * rate;
    }
}

// View
class TravelCostView {
    constructor() {
        this.amountInput = document.getElementById("amount");
        this.rateInput = document.getElementById("rate");
        this.resultSpan = document.getElementById("result");
    }

    getAmount() {
        return parseFloat(this.amountInput.value);
    }

    getRate() {
        return parseFloat(this.rateInput.value);
    }

    displayResult(result) {
        this.resultSpan.textContent = result;
    }
}

// Controller
class TravelCostController {
    constructor(model, view) {
        this.model = model;
        this.view = view;

        document.getElementById("calcBtn").addEventListener("click", () => {
            const amount = this.view.getAmount();
            const rate = this.view.getRate();
            const result = this.model.calculate(amount, rate);
            this.view.displayResult(result);
        });
    }
}

new TravelCostController(new TravelCostModel(), new TravelCostView());
