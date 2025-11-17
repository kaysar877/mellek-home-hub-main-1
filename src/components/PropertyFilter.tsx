
import React, { useState, useEffect } from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";

interface PropertyFilterProps {
  onFilterChange: (filters: any) => void;
  initialFilters?: any;
}

const PropertyFilter: React.FC<PropertyFilterProps> = ({ onFilterChange, initialFilters }) => {
  const [filters, setFilters] = useState(initialFilters || {
    type: 'all',
    propertyType: 'all',
    minPrice: 0,
    maxPrice: 500000,
    bedrooms: 0,
    bathrooms: 0,
    search: ''
  });

  useEffect(() => {
    onFilterChange(filters);
  }, [filters, onFilterChange]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value });
  };

  const handleSelectChange = (name: string, value: string) => {
    setFilters({ ...filters, [name]: value });
  };

  const handleSliderChange = (name: string, value: number[]) => {
    setFilters({ ...filters, [name]: value[0] });
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Input
          placeholder="Search by keyword"
          name="search"
          value={filters.search}
          onChange={handleInputChange}
        />
        <Select value={filters.type} onValueChange={(value) => handleSelectChange('type', value)}>
          <SelectTrigger><SelectValue placeholder="Type" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="sale">For Sale</SelectItem>
            <SelectItem value="rent">For Rent</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filters.propertyType} onValueChange={(value) => handleSelectChange('propertyType', value)}>
          <SelectTrigger><SelectValue placeholder="Property Type" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Property Types</SelectItem>
            <SelectItem value="house">House</SelectItem>
            <SelectItem value="apartment">Apartment</SelectItem>
            <SelectItem value="villa">Villa</SelectItem>
            <SelectItem value="land">Land</SelectItem>
            <SelectItem value="commercial">Commercial</SelectItem>
          </SelectContent>
        </Select>
        <div className="space-y-2">
          <Label>Price Range: ${filters.minPrice} - ${filters.maxPrice}</Label>
          <Slider
            defaultValue={[filters.minPrice, filters.maxPrice]}
            max={1000000}
            step={10000}
            onValueChange={(value) => setFilters({ ...filters, minPrice: value[0], maxPrice: value[1] })}
          />
        </div>
      </div>
    </div>
  );
};

export default PropertyFilter;
