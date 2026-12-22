
import React from "react";

import AddressFields from "./AddressFields";

import "./ShippingAddressCard.css";

const ShippingAddressCard = ({
  address,
  index,
  onChange,
  onRemove,
  countries,
}) => {

  return (
    <div className="additional-address-card">

      {/* ADDRESS HEADER */}

      <div className="address-card-heading">

        <h4>
          Shipping address {index + 2}
        </h4>

        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove shipping address ${index + 2}`}
        >
          Remove
        </button>

      </div>

      {/* ADDRESS FIELDS */}

      <AddressFields
        address={address}
        onChange={onChange}
        countries={countries}
        showPhone={true}
      />

    </div>
  );
};

export default ShippingAddressCard;
