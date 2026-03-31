import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { DeliveryOption, EstimatedDates, ShippingFormData } from '@/types/shipping';
import { styles } from './shipping.styles';

interface DeliveryOptionsSectionProps {
  deliveryOptions: DeliveryOption[];
  selectedDelivery: string;
  estimatedDates: EstimatedDates;
  formData: ShippingFormData;
  onSelectDelivery: (id: string) => void;
}

export const DeliveryOptionsSection: React.FC<DeliveryOptionsSectionProps> = ({
  deliveryOptions,
  selectedDelivery,
  estimatedDates,
  formData,
  onSelectDelivery,
}) => {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Delivery Options</Text>

      {deliveryOptions.length === 0 ? (
        <View style={styles.emptyState}>
          <Icon name="local-shipping" size={48} color="#D1D5DB" />
          <Text style={styles.emptyText}>
            Please select a country in your shipping address to see
            delivery options.
          </Text>
        </View>
      ) : (
        <>
          {deliveryOptions.map((option) => (
            <TouchableOpacity
              key={option.id}
              style={[
                styles.deliveryOption,
                selectedDelivery === option.id &&
                  styles.deliveryOptionSelected,
              ]}
              onPress={() => onSelectDelivery(option.id)}
            >
              <View style={styles.deliveryHeader}>
                <View style={styles.deliveryLeft}>
                  <View
                    style={[
                      styles.radio,
                      selectedDelivery === option.id &&
                        styles.radioSelected,
                    ]}
                  >
                    {selectedDelivery === option.id && (
                      <View style={styles.radioDot} />
                    )}
                  </View>
                  <View>
                    <Text style={styles.deliveryName}>
                      {option.name}
                    </Text>
                    <Text style={styles.deliveryDescription}>
                      {option.description}
                    </Text>
                  </View>
                </View>
                <Text style={styles.deliveryPrice}>
                  {option.price === 0
                    ? "Free"
                    : `$${option.price.toFixed(2)}`}
                </Text>
              </View>

              {selectedDelivery === option.id && (
                <View style={styles.deliveryDetails}>
                  <Text style={styles.detailsTitle}>
                    Estimated Delivery Dates:
                  </Text>
                  <View style={styles.datesContainer}>
                    {(option.type === "standard"
                      ? estimatedDates.standard
                      : estimatedDates.express
                    ).map((date, index) => (
                      <View key={index} style={styles.dateBox}>
                        <Text style={styles.dateLabel}>
                          {index === 0 ? "Earliest: " : "Latest: "}
                        </Text>
                        <Text style={styles.dateText}>{date}</Text>
                      </View>
                    ))}
                  </View>
                  {option.type === "express" && (
                    <View style={styles.expressBadge}>
                      <Icon name="bolt" size={14} color="#10B981" />
                      <Text style={styles.expressText}>
                        Priority handling and faster customs clearance
                      </Text>
                    </View>
                  )}
                </View>
              )}
            </TouchableOpacity>
          ))}
        </>
      )}

      {formData.country && deliveryOptions.length > 0 && (
        <View style={styles.infoAlert}>
          <Icon name="info" size={20} color="#3B82F6" />
          <View style={styles.infoAlertContent}>
            <Text style={styles.infoAlertTitle}>
              Shipping Information
            </Text>
            <Text style={styles.infoAlertText}>
              Delivery times are calculated based on business days and
              may vary due to customs processing, local holidays, or
              weather conditions.
            </Text>
          </View>
        </View>
      )}
    </View>
  );
};