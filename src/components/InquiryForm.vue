<script setup>
import { nextTick, onMounted, reactive, ref } from "vue";
import { FIELD_LIMITS, HELP_TYPES, MAX_BODY, validateInquiry } from "../../server/validate-inquiry.js";
import { site } from "../content/site.js";

const form = site.form;
const initialValues = {
  name: "",
  email: "",
  organization: "",
  help: "",
  message: "",
  company: "",
};
const values = reactive({ ...initialValues });
const errors = ref({});
const status = ref("idle");
const formError = ref("");
const ready = ref(false);
const formElement = ref(null);
const errorMessage = ref(null);
const successTitle = ref(null);

onMounted(() => {
  ready.value = true;
});

async function showFieldErrors(next) {
  errors.value = next;
  status.value = "idle";
  await nextTick();
  formElement.value?.querySelector('[aria-invalid="true"]')?.focus();
}

async function onSubmit() {
  if (!ready.value || status.value === "sending" || status.value === "success") return;

  formError.value = "";
  const { errors: validationErrors } = validateInquiry(values);
  if (Object.keys(validationErrors).length) {
    await showFieldErrors(validationErrors);
    return;
  }

  errors.value = {};
  status.value = "sending";
  try {
    const body = JSON.stringify(values);
    if (new TextEncoder().encode(body).byteLength > MAX_BODY) {
      throw new Error(form.tooLong);
    }
    const response = await fetch("/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.ok) {
      if (data.errors) {
        await showFieldErrors(data.errors);
        return;
      }
      throw new Error(data.error || form.sendFailed);
    }
    Object.assign(values, initialValues);
    status.value = "success";
    await nextTick();
    successTitle.value?.focus();
  } catch (error) {
    status.value = "idle";
    formError.value = error instanceof TypeError ? form.unreachable : error.message;
    await nextTick();
    errorMessage.value?.focus();
  }
}

function touch(field) {
  delete errors.value[field];
}

async function reset() {
  status.value = "idle";
  await nextTick();
  formElement.value?.elements.namedItem("name")?.focus();
}
</script>

<template>
  <section class="section">
    <div class="shell contact-grid">
      <div class="contact-intro">
        <h2>{{ form.title }}</h2>
        <p>{{ form.intro }}</p>
        <div class="contact-note">
          <h3>{{ form.nextTitle }}</h3>
          <p>{{ form.nextText }}</p>
        </div>
      </div>

      <div class="form-card">
        <div v-if="status === 'success'" class="form-success">
          <h3 ref="successTitle" tabindex="-1">{{ form.successTitle }}</h3>
          <p>{{ form.successBody }}</p>
          <button class="button button-secondary" type="button" @click="reset">{{ form.another }}</button>
        </div>

        <form
          v-else
          ref="formElement"
          method="post"
          :aria-busy="status === 'sending'"
          novalidate
          @submit.prevent="onSubmit"
        >
          <p class="form-note">{{ form.requiredNote }}</p>
          <!-- Static on purpose: a browser with JavaScript parses noscript content as text, so bound content here would not hydrate cleanly. -->
          <noscript><p class="form-note">Enable JavaScript to send your message.</p></noscript>
          <fieldset :disabled="!ready || status === 'sending'">
            <div class="honeypot" aria-hidden="true">
              <label for="company">Company website</label>
              <input id="company" v-model="values.company" type="text" tabindex="-1" autocomplete="off" />
            </div>

            <div class="field" :class="{ invalid: errors.name }">
              <label for="name">{{ form.fields.name }}</label>
              <input
                id="name"
                v-model="values.name"
                name="name"
                type="text"
                autocomplete="name"
                required
                :maxlength="FIELD_LIMITS.name"
                :aria-invalid="Boolean(errors.name)"
                :aria-describedby="errors.name ? 'name-error' : undefined"
                @input="touch('name')"
              />
              <p v-if="errors.name" id="name-error" class="field-error">{{ errors.name }}</p>
            </div>

            <div class="field" :class="{ invalid: errors.email }">
              <label for="email">{{ form.fields.email }}</label>
              <input
                id="email"
                v-model="values.email"
                name="email"
                type="email"
                autocomplete="email"
                inputmode="email"
                required
                :maxlength="FIELD_LIMITS.email"
                :aria-invalid="Boolean(errors.email)"
                :aria-describedby="errors.email ? 'email-error' : undefined"
                @input="touch('email')"
              />
              <p v-if="errors.email" id="email-error" class="field-error">{{ errors.email }}</p>
            </div>

            <div class="field">
              <label for="organization">
                {{ form.fields.organization }}
                <span class="optional">{{ form.optional }}</span>
              </label>
              <input
                id="organization"
                v-model="values.organization"
                name="organization"
                type="text"
                autocomplete="organization"
                :maxlength="FIELD_LIMITS.organization"
              />
            </div>

            <div class="field" :class="{ invalid: errors.help }">
              <label for="help">
                {{ form.fields.help }}
                <span class="optional">{{ form.optional }}</span>
              </label>
              <select
                id="help"
                v-model="values.help"
                name="help"
                :aria-invalid="Boolean(errors.help)"
                :aria-describedby="errors.help ? 'help-error' : undefined"
                @change="touch('help')"
              >
                <option value="">{{ form.helpPlaceholder }}</option>
                <option v-for="type in HELP_TYPES" :key="type.value" :value="type.value">{{ type.label }}</option>
              </select>
              <p v-if="errors.help" id="help-error" class="field-error">{{ errors.help }}</p>
            </div>

            <div class="field" :class="{ invalid: errors.message }">
              <label for="message">{{ form.fields.message }}</label>
              <textarea
                id="message"
                v-model="values.message"
                name="message"
                rows="6"
                required
                :maxlength="FIELD_LIMITS.message"
                :aria-invalid="Boolean(errors.message)"
                :aria-describedby="errors.message ? 'message-error' : undefined"
                @input="touch('message')"
              ></textarea>
              <p v-if="errors.message" id="message-error" class="field-error">{{ errors.message }}</p>
            </div>

            <p id="inquiry-privacy" class="form-note">{{ form.privacyNote }}</p>
            <p v-if="formError" ref="errorMessage" class="form-error" tabindex="-1">{{ formError }}</p>
            <button class="button" type="submit" aria-describedby="inquiry-privacy">
              {{ status === "sending" ? form.sending : form.submit }}
            </button>
          </fieldset>
        </form>
        <p class="sr-only" role="status">{{ status === "sending" ? form.sending : "" }}</p>
      </div>
    </div>
  </section>
</template>
