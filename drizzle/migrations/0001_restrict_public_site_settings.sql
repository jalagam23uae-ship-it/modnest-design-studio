ALTER POLICY public_settings ON public.site_settings TO anon USING (id = 'main');
DROP POLICY admin_settings ON public.site_settings;
CREATE POLICY settings_authenticated_read ON public.site_settings FOR SELECT TO authenticated USING (id = 'main' OR (select public.has_role((select auth.uid()), 'admin'::public.app_role)));
CREATE POLICY settings_admin_insert ON public.site_settings FOR INSERT TO authenticated WITH CHECK ((select public.has_role((select auth.uid()), 'admin'::public.app_role)));
CREATE POLICY settings_admin_update ON public.site_settings FOR UPDATE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin'::public.app_role))) WITH CHECK ((select public.has_role((select auth.uid()), 'admin'::public.app_role)));
CREATE POLICY settings_admin_delete ON public.site_settings FOR DELETE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin'::public.app_role)));