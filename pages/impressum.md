---
layout: default
title: "Impressum"
seo_title: "Impressum - Veronika Aydin"
description: "Impressum der Website von Veronika Aydin, Autorin: Anschrift, E-Mail und Verantwortung für die Inhalte."
permalink: /about/
---
{%- comment -%} Phone number and tax IDs come from _config.yml. A line that is empty there does not appear here. {%- endcomment -%}
{%- assign angaben = site.impressum %}

<div class="recht" markdown="1">

<address>
<strong>Veronika Aydin</strong><br>
Hammstraße 29<br>
53757 Sankt Augustin
</address>

<p>{% if angaben.telefon and angaben.telefon != "" %}Telefon: <a href="tel:{{ angaben.telefon | replace: ' ', '' | replace: '-', '' | replace: '/', '' }}">{{ angaben.telefon }}</a><br>
{% endif %}E-Mail: <a href="mailto:veronika.aydin@gmx.de">veronika.aydin@gmx.de</a></p>
{% if angaben.umsatzsteuer_id and angaben.umsatzsteuer_id != "" %}
<p>Umsatzsteuer-Identifikationsnummer: {{ angaben.umsatzsteuer_id }}</p>
{% elsif angaben.wirtschafts_id and angaben.wirtschafts_id != "" %}
<p>Wirtschafts-Identifikationsnummer: {{ angaben.wirtschafts_id }}</p>
{% endif %}
<p><strong>Verantwortlich</strong> für die Inhalte auf dieser Webseite:<br>
Veronika Aydin, Hammstraße 29, <span class="ganz">53757 Sankt Augustin</span></p>

## Urheberrecht

Die auf dieser Webseite veröffentlichten Inhalte und Werke sind urheberrechtlich geschützt. Jede vom deutschen Urheberrecht nicht zugelassene Verwertung bedarf der vorherigen schriftlichen Zustimmung von Veronika Aydin oder des Urhebers. Dies gilt insbesondere für Vervielfältigung, Bearbeitung, Übersetzung, Einspeicherung, Verarbeitung bzw. Wiedergabe von Inhalten in Datenbanken oder anderen elektronischen Medien und Systemen. Inhalte und Beiträge Dritter sind dabei als solche gekennzeichnet. Die unerlaubte Vervielfältigung oder Weitergabe einzelner Inhalte oder kompletter Seiten ist nicht gestattet und strafbar. Lediglich die Herstellung von Kopien und Downloads für den persönlichen, privaten und nicht kommerziellen Gebrauch ist erlaubt.

## Externe Links

Meine Webseite enthält Verknüpfungen zu Webseiten Dritter ("externe Links"). Diese Webseiten unterliegen der Haftung der jeweiligen Betreiber. Ich habe bei der erstmaligen Verknüpfung der externen Links die fremden Inhalte daraufhin überprüft, ob etwaige Rechtsverstöße bestehen. Zu dem Zeitpunkt waren keine Rechtsverstöße ersichtlich. Ich habe keinerlei Einfluss auf die aktuelle und zukünftige Gestaltung und auf die Inhalte der verknüpften Seiten. Das Setzen von externen Links bedeutet nicht, dass ich mir die hinter dem Verweis oder Link liegenden Inhalte zu Eigen mache. Eine ständige Kontrolle dieser externen Links ist für mich ohne konkrete Hinweise auf Rechtsverstöße nicht zumutbar. Bei Kenntnis von Rechtsverstößen werden jedoch derartige externe Links unverzüglich gelöscht.

## Unerwünschte Werbung

Der Nutzung von im Rahmen der Impressumspflicht veröffentlichten Kontaktdaten durch Dritte zur Übersendung von nicht ausdrücklich angeforderter Werbung und Informationsmaterialien wird hiermit ausdrücklich widersprochen. Die Betreiberin der Seiten behält sich ausdrücklich rechtliche Schritte im Falle der unverlangten Zusendung von Werbeinformationen, etwa durch Spam-Mails, vor.

</div>
