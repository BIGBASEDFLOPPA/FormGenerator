import { createStore } from 'vuex';

export default createStore({
    state: {
        forms: {
            testpage1: {},
            testpage2: {}
        }
    },
    mutations: {
        saveForm(state, { formName, data }) {
            state.forms[formName] = data;
        }
    }
});
