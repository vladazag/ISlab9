// Model
class TravelCostModel {
    calculate(amount, rate) {
        return amount * rate;
    }
}

// View
class TravelCostView {
    constructor() {
        this.resultSpan = document.getElementById("result");
    }

    showResult(result) {
        this.resultSpan.textContent = result;
    }
}

// Presenter 
class TravelCostPresenter {
    constructor(model, view) {
        this.model = model;
        this.view = view;

        // Presenter отримує доступ до полів
        this.amountInput = document.getElementById("amount");
        this.rateInput = document.getElementById("rate");

        document.getElementById("calcBtn").addEventListener("click", () => {
            const amount = parseFloat(this.amountInput.value);
            const rate = parseFloat(this.rateInput.value);
            const result = this.model.calculate(amount, rate);

            this.view.showResult(result);
        });
    }
}

new TravelCostPresenter(new TravelCostModel(), new TravelCostView());
