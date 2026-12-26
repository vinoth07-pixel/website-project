import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api } from '../lib/api';
import { business as fallbackBusiness } from '../config/business';
import { trackEvent } from '../lib/analytics';

const AppContext = createContext(null);
const COMPARE_KEY = 'insyraa_compare_ids';
const SAVED_KEY = 'insyraa_saved_ids';

export function AppProvider({ children }) {
  const [business, setBusiness] = useState(fallbackBusiness);
  const [locations, setLocations] = useState([]);
  const [projects, setProjects] = useState([]);
  const [properties, setProperties] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(null);

  const [compareIds, setCompareIds] = useState(() => {
    try {
      const raw = localStorage.getItem(COMPARE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [savedIds, setSavedIds] = useState(() => {
    try {
      const raw = localStorage.getItem(SAVED_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const refreshBootstrap = useCallback(async () => {
    try {
      setApiError(null);
      const data = await api.getBootstrap();
      setBusiness({ ...fallbackBusiness, ...(data.business || {}) });
      setLocations(data.locations || []);
      setProjects(data.projects || []);
      setProperties(data.properties || []);
      setTestimonials(data.testimonials || []);
    } catch (err) {
      setApiError(err.message || 'Unable to load property catalog.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshBootstrap();
  }, [refreshBootstrap]);

  useEffect(() => {
    try {
      localStorage.setItem(COMPARE_KEY, JSON.stringify(compareIds));
    } catch {
      // ignore
    }
  }, [compareIds]);

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_KEY, JSON.stringify(savedIds));
    } catch {
      // ignore
    }
  }, [savedIds]);

  const toggleCompare = useCallback((propertyId) => {
    setCompareIds((prev) => {
      if (prev.includes(propertyId)) {
        return prev.filter((id) => id !== propertyId);
      }
      if (prev.length >= 4) {
        return [...prev.slice(1), propertyId];
      }
      trackEvent('compare_property', { count: prev.length + 1 });
      return [...prev, propertyId];
    });
  }, []);

  const clearCompare = useCallback(() => setCompareIds([]), []);

  const toggleSaved = useCallback((propertyId) => {
    setSavedIds((prev) =>
      prev.includes(propertyId)
        ? prev.filter((id) => id !== propertyId)
        : [...prev, propertyId]
    );
  }, []);

  return (
    <AppContext.Provider
      value={{
        business,
        locations,
        projects,
        properties,
        testimonials,
        loading,
        apiError,
        refreshBootstrap,
        compareIds,
        toggleCompare,
        clearCompare,
        savedIds,
        toggleSaved,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
