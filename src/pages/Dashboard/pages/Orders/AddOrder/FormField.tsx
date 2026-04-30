// TODO  define the types once we are sure all the data fields
export type ItemType = Record<string, any>;
export type FormFieldType = Record<string, any>;

export const ORDER_ITEM: ItemType = {
  weight: "",
  length: "",
  width: "",
  height: "",
  runs: true,
  lot_number: "",
  origin_address: "",
  origin_city: "",
  origin_state: "",
  origin_zip: "",
  origin_contact: "",
  origin_phone: "",
  destination_address: "",
  destination_city: "",
  destination_state: "",
  destination_zip: "",
  destination_contact: "",
  destination_phone: "",
};

export const INITIAL_FORM: FormFieldType = {
  shipper_id: null,
  carrier_id: null,
  status: "new",
  // ──  origin  ────────────────────────────────────────────────
  origin_address: "",
  origin_city: "",
  origin_state: "",
  origin_zip: "",
  origin_contact: "",
  origin_phone: "",
  // ──  destination  ────────────────────────────────────────────────
  destination_address: "",
  destination_city: "",
  destination_state: "",
  destination_zip: "",
  destination_contact: "",
  destination_phone: "",
  // ──────────────────────────────────────────────────

  eta_pickup: "",
  eta_delivery: "",
  total_tariff: "",

  order_items: [],
};

// ── Field definitions ─────────────────────────────────────────────────────────

export const ITEM_FIELDS = [
  {
    key: "year",
    label: "Year *",
    placeholder: "e.g. 2008",
    col: "col-md-3",
    required: true,
  },
  {
    key: "make",
    label: "Make *",
    placeholder: "e.g. Link-Belt",
    col: "col-md-4",
    required: true,
  },
  {
    key: "model",
    label: "Model *",
    placeholder: "e.g. RTC-8075 Rough Terrain Crane",
    col: undefined,
    required: true,
  },
  {
    key: "vin",
    label: "VIN",
    placeholder: "e.g. 1HGBH41JXMN109186",
    col: undefined,
    required: false,
  },
  {
    key: "serial_number",
    label: "S/N",
    placeholder: "e.g. SN-00123",
    col: "col-md-5",
    required: false,
  },
  {
    key: "lot_number",
    label: "Lot Number",
    placeholder: "e.g. 67",
    col: "col-md-3",
    required: false,
  },
];

export const DIMENSION_FIELDS = [
  { prefix: "length", label: "Length" },
  { prefix: "width", label: "Width" },
  { prefix: "height", label: "Height" },
] as const;
