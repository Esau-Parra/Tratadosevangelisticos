<template>
  <div
    class="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 p-5 flex flex-col items-center text-center"
  >
    <!-- Imagen -->
    <div class="w-full flex justify-center mb-4">
      <img
        :src="productCard.img_url"
        class="h-40 object-contain transition-transform duration-300 hover:scale-105"
        alt=""
      />
    </div>

    <!-- Título -->
    <h3 class="text-lg font-bold text-sky-700 mb-1">
      {{ productCard.title }}
    </h3>

    <!-- Descripción -->
    <p class="text-sm text-gray-500 mb-3">
      {{ productCard.description }}
    </p>

    <!-- Precio -->
    <p class="text-xl font-bold text-gray-800 mb-3">
      {{ getPrice(productCard.price) }}
    </p>

    <!-- Cantidad -->
    <div class="flex flex-col items-center gap-2 mb-4">

  <span class="text-sm text-gray-500">Cantidad de paquetes</span>

  <div class="flex items-center border border-gray-300 rounded-lg overflow-hidden">

    <button
      @click="decrease"
      class="px-3 py-1 bg-gray-100 hover:bg-gray-200"
    >
      -
    </button>

    <input
      type="number"
      v-model="quantity"
      min="1"
      placeholder="0"
      class="w-16 text-center outline-none"
      @blur="validateQuantity"
    />

    <button
      @click="increase"
      class="px-3 py-1 bg-gray-100 hover:bg-gray-200"
    >
      +
    </button>

  </div>

  <!-- MENSAJES FUERA DEL INPUT -->
  <p v-if="error" class="text-red-500 text-sm mt-1">
    {{ error }}
  </p>

  <p v-if="success" class="text-green-600 text-sm mt-1">
    {{ success }}
  </p>

</div>

    <!-- Botón -->
    <button
      @click="addToCart"
      class="w-full bg-sky-600 text-white rounded-xl py-2 font-semibold hover:bg-sky-700 transition-colors"
    >
      Añadir al carrito
    </button>
  </div>
</template>


<script setup lang="ts">
import { ref } from "vue";
import { useCartStore } from "../../../../core/store/shoping-store/cart.store";
import { useModeStore } from "../../../../core/store/shoping-store/mode.store";

const modeStore = useModeStore();

const getPrice = (value: number) => {
  if (modeStore.mode === "CO") {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
      currency: "COP",
    }).format(value);
  } else {
    const USD_PRICE = 2.5;

  return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(USD_PRICE);
  }
};

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
});

const quantity = ref(0);

  const increase = () => {
  quantity.value++;
  };

  const decrease = () => {
  if (quantity.value > 1) quantity.value--;
  };

const validateQuantity = () => {
  if (!quantity.value || quantity.value < 1) {
    quantity.value = 1;
  }

  // opcional: límite máximo
  if (quantity.value > 1000) {
    quantity.value = 1000;
  }
};

const productCard = {
  id_product: props.product.id,
  img_url: "/tratados/covers/" + props.product.id + ".jpg",
  title: props.product.title,
  description: props.product.description,
  price: props.product.price,
};

const cartStore = useCartStore();
  import { watch } from "vue";

  watch(
    () => cartStore.cartProducts,
    (newVal) => {
      if (newVal.length === 0) {
        quantity.value = 0;
      }
    }
);

const error = ref("");
const success = ref("");
const showToast = (msg: string) => {
  success.value = msg;

  setTimeout(() => {
    success.value = "";
  }, 2000);
};

const addToCart = () => {
  if (!quantity.value || quantity.value < 1) {
    error.value = "Indica cuántos paquetes deseas";
    return;
  }

  error.value = "";

  const newProduct = {
    ...productCard,
    quantity: quantity.value,
  };

  cartStore.addProductToCart(newProduct);

  showToast("Producto agregado ✔");
  setTimeout(() => {
    success.value = "";
  }, 2000);
};

</script>
