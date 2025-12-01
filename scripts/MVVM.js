// Model
class TravelCostModel {
    calculate(amount, rate) {
        return amount * rate;
    }
}

// ViewModel
class TravelCostViewModel {
    constructor(model, onResultChanged) {
        this.model = model;
        this.amount = 0;
        this.rate = 0;
        this.result = 0;
    }

    setAmount(value) {
        this.amount = value;
        this.calculate();
    }

    setRate(value) {
        this.rate = value;
        this.calculate();
    }

    calculate() {
        this.result = this.model.calculate(this.amount, this.rate);
    }
}

// View
class TravelCostView {
    constructor(viewModel) {
        this.vm = viewModel;
        this.amountInput = document.getElementById("amount");
        this.rateInput = document.getElementById("rate");
        this.resultSpan = document.getElementById("result");

        this.amountInput.addEventListener("input", () => {
            this.vm.setAmount(parseFloat(this.amountInput.value))
            this.updateResult();
        });

        this.rateInput.addEventListener("input", () => {
            this.vm.setRate(parseFloat(this.rateInput.value));
            this.updateResult();
        });
    }

    updateResult() {
        this.resultSpan.textContent = this.vm.result;
    }
}

const vm = new TravelCostViewModel(new TravelCostModel());
new TravelCostView(vm);