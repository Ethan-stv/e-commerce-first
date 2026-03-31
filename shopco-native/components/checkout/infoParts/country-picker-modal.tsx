import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Country } from '@/types/info';
import { styles } from './country-picker-modal.styles';

interface CountryPickerModalProps {
  countries: Country[];
  selectedCountry: string;
  onSelect: (code: string) => void;
}

export const CountryPickerModal: React.FC<CountryPickerModalProps> = ({
  countries,
  selectedCountry,
  onSelect,
}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const selectedCountryObj = countries.find((c) => c.code === selectedCountry);

  const filteredCountries = countries.filter((country) =>
    country.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelect = (code: string) => {
    onSelect(code);
    setModalVisible(false);
    setSearchQuery("");
  };

  return (
    <>
      <TouchableOpacity
        style={styles.pickerButton}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.pickerButtonText}>
          {selectedCountryObj
            ? `${selectedCountryObj.flagCode} ${selectedCountryObj.name}`
            : "Select Country..."}
        </Text>
        <Icon name="arrow-drop-down" size={24} color="#6B7280" />
      </TouchableOpacity>

      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Country</Text>
              <TouchableOpacity
                onPress={() => setModalVisible(false)}
                style={styles.closeButton}
              >
                <Icon name="close" size={24} color="#4B5563" />
              </TouchableOpacity>
            </View>

            <View style={styles.searchContainer}>
              <Icon
                name="search"
                size={20}
                color="#9CA3AF"
                style={styles.searchIcon}
              />
              <TextInput
                style={styles.searchInput}
                placeholder="Search countries..."
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholderTextColor="#9CA3AF"
              />
            </View>

            <FlatList
              data={filteredCountries}
              keyExtractor={(item) => item.code}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.countryItem,
                    item.code === selectedCountry && styles.countryItemSelected,
                  ]}
                  onPress={() => handleSelect(item.code)}
                >
                  <Text style={styles.countryFlag}>{item.flagCode}</Text>
                  <Text
                    style={[
                      styles.countryName,
                      item.code === selectedCountry &&
                        styles.countryNameSelected,
                    ]}
                  >
                    {item.name}
                  </Text>
                  {item.code === selectedCountry && (
                    <Icon name="check" size={20} color="#10B981" />
                  )}
                </TouchableOpacity>
              )}
              ItemSeparatorComponent={() => <View style={styles.separator} />}
            />
          </View>
        </View>
      </Modal>
    </>
  );
};